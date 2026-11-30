import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Blog posts and categories stop being localized: every language of a record becomes its
 * own record with a `language` field (en / fa / ar), because the Persian, Arabic and
 * English posts are written separately, not translated.
 *
 * - The first language of each record (en, then fa, then ar) keeps the original id, so
 *   existing English URLs and admin links stay the same; the other languages get new ids.
 * - A post's categories are remapped to the category record of the same language.
 * - Version history is rebuilt as one version per record, taken from the latest version,
 *   so an unpublished draft (or a draft-only language) is kept as a draft.
 *
 * `down` restores the localized table layout but not the data; restore from a backup instead.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "public"."enum_posts_language" AS ENUM('en', 'fa', 'ar');
  CREATE TYPE "public"."enum__posts_v_version_language" AS ENUM('en', 'fa', 'ar');
  CREATE TYPE "public"."enum_categories_language" AS ENUM('en', 'fa', 'ar');
  DROP INDEX "categories_slug_idx";

  ALTER TABLE "posts" ADD COLUMN "language" "enum_posts_language" DEFAULT 'en';
  ALTER TABLE "posts" ADD COLUMN "title" varchar;
  ALTER TABLE "posts" ADD COLUMN "slug" varchar;
  ALTER TABLE "posts" ADD COLUMN "excerpt" varchar;
  ALTER TABLE "posts" ADD COLUMN "body" jsonb;
  ALTER TABLE "posts" ADD COLUMN "seo_meta_title" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_meta_description" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_meta_keywords" varchar;
  ALTER TABLE "posts" ADD COLUMN "image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_language" "enum__posts_v_version_language" DEFAULT 'en';
  ALTER TABLE "_posts_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_slug" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_excerpt" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_body" jsonb;
  ALTER TABLE "_posts_v" ADD COLUMN "version_seo_meta_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_seo_meta_description" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_seo_meta_keywords" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_image_id" integer;
  ALTER TABLE "categories" ADD COLUMN "language" "enum_categories_language" DEFAULT 'en' NOT NULL;
  ALTER TABLE "categories" ADD COLUMN "name" varchar;
  ALTER TABLE "categories" ADD COLUMN "description" varchar;

  -- 1. Categories: one record per language.
  CREATE TEMP TABLE _cat_map (old_id int, lang text, new_id int) ON COMMIT DROP;
  DO $mig$
  DECLARE r record; nid int;
  BEGIN
    FOR r IN
      SELECT l._parent_id, l._locale::text AS lang, l.name, l.description,
             c.slug, c.image_id, c.created_at, c.updated_at,
             row_number() OVER (PARTITION BY l._parent_id
               ORDER BY CASE l._locale::text WHEN 'en' THEN 0 WHEN 'fa' THEN 1 ELSE 2 END) AS rn
      FROM categories_locales l JOIN categories c ON c.id = l._parent_id
      ORDER BY l._parent_id, rn
    LOOP
      IF r.rn = 1 THEN
        UPDATE categories SET language = r.lang::enum_categories_language, name = r.name, description = r.description
        WHERE id = r._parent_id;
        nid := r._parent_id;
      ELSE
        INSERT INTO categories (slug, image_id, created_at, updated_at, language, name, description)
        VALUES (r.slug, r.image_id, r.created_at, r.updated_at, r.lang::enum_categories_language, r.name, r.description)
        RETURNING id INTO nid;
      END IF;
      INSERT INTO _cat_map VALUES (r._parent_id, r.lang, nid);
    END LOOP;
  END $mig$;
  INSERT INTO _cat_map SELECT id, 'en', id FROM categories WHERE name IS NULL;
  UPDATE categories SET name = slug WHERE name IS NULL;

  -- 2. Posts: one record per language that has a title (published, or only in a draft).
  CREATE TEMP TABLE _post_map (old_id int, lang text, new_id int, old_v_id int, has_main boolean, use_version boolean) ON COMMIT DROP;
  CREATE TEMP TABLE _new_versions (
    post_id int, lang text, status text, reading_time numeric, author_id int,
    doc_created timestamptz, doc_updated timestamptz, v_created timestamptz, v_updated timestamptz,
    title varchar, slug varchar, excerpt varchar, body jsonb, image_id int,
    seo_meta_title varchar, seo_meta_description varchar, seo_meta_keywords varchar
  ) ON COMMIT DROP;
  DO $mig$
  DECLARE r record; nid int; has_main boolean; use_v boolean;
  BEGIN
    FOR r IN
      WITH lv AS (
        SELECT DISTINCT ON (parent_id) * FROM _posts_v WHERE parent_id IS NOT NULL
        ORDER BY parent_id, latest DESC NULLS LAST, updated_at DESC
      ),
      langs AS (
        SELECT _parent_id AS post_id, _locale::text AS lang FROM posts_locales WHERE title IS NOT NULL
        UNION
        SELECT lv.parent_id, vl._locale::text FROM lv JOIN _posts_v_locales vl ON vl._parent_id = lv.id
        WHERE vl.version_title IS NOT NULL
      )
      SELECT p.id AS pid, p.reading_time, p.created_at, p.updated_at, p._status::text AS status, p.author_id,
             g.lang,
             lv.id AS v_id, lv.version__status::text AS v_status, lv.version_reading_time AS v_rt,
             lv.version_author_id AS v_author, lv.created_at AS v_created, lv.updated_at AS v_updated,
             pl.title, pl.slug, pl.excerpt, pl.body, pl.image_id,
             pl.seo_meta_title, pl.seo_meta_description, pl.seo_meta_keywords,
             vl.version_title, vl.version_slug, vl.version_excerpt, vl.version_body, vl.version_image_id,
             vl.version_seo_meta_title, vl.version_seo_meta_description, vl.version_seo_meta_keywords,
             row_number() OVER (PARTITION BY p.id
               ORDER BY CASE g.lang WHEN 'en' THEN 0 WHEN 'fa' THEN 1 ELSE 2 END) AS rn
      FROM langs g
      JOIN posts p ON p.id = g.post_id
      LEFT JOIN posts_locales pl ON pl._parent_id = p.id AND pl._locale::text = g.lang AND pl.title IS NOT NULL
      LEFT JOIN lv ON lv.parent_id = p.id
      LEFT JOIN _posts_v_locales vl ON vl._parent_id = lv.id AND vl._locale::text = g.lang AND vl.version_title IS NOT NULL
      ORDER BY p.id, rn
    LOOP
      has_main := r.title IS NOT NULL;
      use_v := r.version_title IS NOT NULL;
      IF r.rn = 1 THEN
        UPDATE posts SET
          language = r.lang::enum_posts_language,
          _status = (CASE WHEN has_main THEN r.status ELSE 'draft' END)::enum_posts_status,
          title = CASE WHEN has_main THEN r.title ELSE r.version_title END,
          slug = CASE WHEN has_main THEN r.slug ELSE r.version_slug END,
          excerpt = CASE WHEN has_main THEN r.excerpt ELSE r.version_excerpt END,
          body = CASE WHEN has_main THEN r.body ELSE r.version_body END,
          image_id = CASE WHEN has_main THEN r.image_id ELSE r.version_image_id END,
          seo_meta_title = CASE WHEN has_main THEN r.seo_meta_title ELSE r.version_seo_meta_title END,
          seo_meta_description = CASE WHEN has_main THEN r.seo_meta_description ELSE r.version_seo_meta_description END,
          seo_meta_keywords = CASE WHEN has_main THEN r.seo_meta_keywords ELSE r.version_seo_meta_keywords END
        WHERE id = r.pid;
        nid := r.pid;
      ELSE
        INSERT INTO posts (reading_time, created_at, updated_at, _status, author_id, language,
                           title, slug, excerpt, body, image_id, seo_meta_title, seo_meta_description, seo_meta_keywords)
        VALUES (
          r.reading_time, r.created_at, r.updated_at,
          (CASE WHEN has_main THEN r.status ELSE 'draft' END)::enum_posts_status,
          r.author_id, r.lang::enum_posts_language,
          CASE WHEN has_main THEN r.title ELSE r.version_title END,
          CASE WHEN has_main THEN r.slug ELSE r.version_slug END,
          CASE WHEN has_main THEN r.excerpt ELSE r.version_excerpt END,
          CASE WHEN has_main THEN r.body ELSE r.version_body END,
          CASE WHEN has_main THEN r.image_id ELSE r.version_image_id END,
          CASE WHEN has_main THEN r.seo_meta_title ELSE r.version_seo_meta_title END,
          CASE WHEN has_main THEN r.seo_meta_description ELSE r.version_seo_meta_description END,
          CASE WHEN has_main THEN r.seo_meta_keywords ELSE r.version_seo_meta_keywords END)
        RETURNING id INTO nid;
      END IF;
      INSERT INTO _post_map VALUES (r.pid, r.lang, nid, r.v_id, has_main, use_v);
      INSERT INTO _new_versions VALUES (
        nid, r.lang,
        CASE WHEN use_v THEN COALESCE(r.v_status, 'draft') WHEN has_main THEN r.status ELSE 'draft' END,
        CASE WHEN use_v THEN COALESCE(r.v_rt, r.reading_time) ELSE r.reading_time END,
        CASE WHEN use_v THEN COALESCE(r.v_author, r.author_id) ELSE r.author_id END,
        r.created_at, r.updated_at,
        COALESCE(r.v_created, r.updated_at), COALESCE(r.v_updated, r.updated_at),
        CASE WHEN use_v THEN r.version_title ELSE r.title END,
        CASE WHEN use_v THEN r.version_slug ELSE r.slug END,
        CASE WHEN use_v THEN r.version_excerpt ELSE r.excerpt END,
        CASE WHEN use_v THEN r.version_body ELSE r.body END,
        CASE WHEN use_v THEN r.version_image_id ELSE r.image_id END,
        CASE WHEN use_v THEN r.version_seo_meta_title ELSE r.seo_meta_title END,
        CASE WHEN use_v THEN r.version_seo_meta_description ELSE r.seo_meta_description END,
        CASE WHEN use_v THEN r.version_seo_meta_keywords ELSE r.seo_meta_keywords END);
    END LOOP;
  END $mig$;

  -- 3. Category links, remapped to the category of the post's language.
  CREATE TEMP TABLE _new_rels ON COMMIT DROP AS
    SELECT m.new_id AS parent_id, r."order", r.path, cm.new_id AS categories_id
    FROM _post_map m
    JOIN posts_rels r ON r.parent_id = m.old_id AND r.path = 'categories'
    JOIN _cat_map cm ON cm.old_id = r.categories_id AND cm.lang = m.lang
    WHERE m.has_main
    UNION ALL
    SELECT m.new_id, vr."order", vr.path, cm.new_id
    FROM _post_map m
    JOIN _posts_v_rels vr ON vr.parent_id = m.old_v_id AND vr.path = 'categories'
    JOIN _cat_map cm ON cm.old_id = vr.categories_id AND cm.lang = m.lang
    WHERE NOT m.has_main;
  CREATE TEMP TABLE _new_vrels ON COMMIT DROP AS
    SELECT m.new_id AS post_id, vr."order", vr.path, cm.new_id AS categories_id
    FROM _post_map m
    JOIN _posts_v_rels vr ON vr.parent_id = m.old_v_id AND vr.path = 'categories'
    JOIN _cat_map cm ON cm.old_id = vr.categories_id AND cm.lang = m.lang
    WHERE m.use_version
    UNION ALL
    SELECT m.new_id, r."order", r.path, cm.new_id
    FROM _post_map m
    JOIN posts_rels r ON r.parent_id = m.old_id AND r.path = 'categories'
    JOIN _cat_map cm ON cm.old_id = r.categories_id AND cm.lang = m.lang
    WHERE NOT m.use_version;
  DELETE FROM posts_rels WHERE path = 'categories';
  INSERT INTO posts_rels ("order", parent_id, path, categories_id)
    SELECT "order", parent_id, path, categories_id FROM _new_rels;

  -- 4. Versions: one latest version per record.
  DELETE FROM _posts_v;
  INSERT INTO _posts_v (parent_id, version_reading_time, version_updated_at, version_created_at, version__status,
                        created_at, updated_at, latest, autosave, version_author_id, version_language,
                        version_title, version_slug, version_excerpt, version_body, version_image_id,
                        version_seo_meta_title, version_seo_meta_description, version_seo_meta_keywords)
    SELECT post_id, reading_time, doc_updated, doc_created, status::enum__posts_v_version_status,
           v_created, v_updated, true, false, author_id, lang::enum__posts_v_version_language,
           title, slug, excerpt, body, image_id, seo_meta_title, seo_meta_description, seo_meta_keywords
    FROM _new_versions;
  INSERT INTO _posts_v_rels ("order", parent_id, path, categories_id)
    SELECT vr."order", v.id, vr.path, vr.categories_id
    FROM _new_vrels vr JOIN _posts_v v ON v.parent_id = vr.post_id;

  -- 5. Drop the per-language tables and finish the schema.
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  ALTER TABLE "categories" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_language_idx" ON "posts" USING btree ("language");
  CREATE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_image_idx" ON "posts" USING btree ("image_id");
  CREATE UNIQUE INDEX "language_slug_idx" ON "posts" USING btree ("language","slug");
  CREATE INDEX "_posts_v_version_version_language_idx" ON "_posts_v" USING btree ("version_language");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_image_idx" ON "_posts_v" USING btree ("version_image_id");
  CREATE INDEX "version_language_version_slug_idx" ON "_posts_v" USING btree ("version_language","version_slug");
  CREATE INDEX "categories_language_idx" ON "categories" USING btree ("language");
  CREATE UNIQUE INDEX "language_slug_1_idx" ON "categories" USING btree ("language","slug");
  CREATE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"excerpt" varchar,
  	"body" jsonb,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_meta_keywords" varchar,
  	"image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_body" jsonb,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_meta_keywords" varchar,
  	"version_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_image_id_media_id_fk";
  
  DROP INDEX "posts_language_idx";
  DROP INDEX "posts_slug_idx";
  DROP INDEX "posts_image_idx";
  DROP INDEX "language_slug_idx";
  DROP INDEX "_posts_v_version_version_language_idx";
  DROP INDEX "_posts_v_version_version_slug_idx";
  DROP INDEX "_posts_v_version_version_image_idx";
  DROP INDEX "version_language_version_slug_idx";
  DROP INDEX "categories_language_idx";
  DROP INDEX "language_slug_1_idx";
  DROP INDEX "categories_slug_idx";
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts_locales" USING btree ("slug","_locale");
  CREATE INDEX "posts_image_idx" ON "posts_locales" USING btree ("image_id","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_posts_v_version_version_image_idx" ON "_posts_v_locales" USING btree ("version_image_id","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  ALTER TABLE "posts" DROP COLUMN "language";
  ALTER TABLE "posts" DROP COLUMN "title";
  ALTER TABLE "posts" DROP COLUMN "slug";
  ALTER TABLE "posts" DROP COLUMN "excerpt";
  ALTER TABLE "posts" DROP COLUMN "body";
  ALTER TABLE "posts" DROP COLUMN "seo_meta_title";
  ALTER TABLE "posts" DROP COLUMN "seo_meta_description";
  ALTER TABLE "posts" DROP COLUMN "seo_meta_keywords";
  ALTER TABLE "posts" DROP COLUMN "image_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_language";
  ALTER TABLE "_posts_v" DROP COLUMN "version_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_slug";
  ALTER TABLE "_posts_v" DROP COLUMN "version_excerpt";
  ALTER TABLE "_posts_v" DROP COLUMN "version_body";
  ALTER TABLE "_posts_v" DROP COLUMN "version_seo_meta_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_seo_meta_description";
  ALTER TABLE "_posts_v" DROP COLUMN "version_seo_meta_keywords";
  ALTER TABLE "_posts_v" DROP COLUMN "version_image_id";
  ALTER TABLE "categories" DROP COLUMN "language";
  ALTER TABLE "categories" DROP COLUMN "name";
  ALTER TABLE "categories" DROP COLUMN "description";
  DROP TYPE "public"."enum_posts_language";
  DROP TYPE "public"."enum__posts_v_version_language";
  DROP TYPE "public"."enum_categories_language";`)
}
