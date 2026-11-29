// storage-adapter-import-placeholder
import { postgresAdapter } from "@payloadcms/db-postgres";
import { payloadCloudPlugin } from "@payloadcms/payload-cloud";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Users } from "./collections/Users.ts";
import { Media } from "./collections/Media.ts";
import { Posts } from "./collections/Posts.ts";
import { Categories } from "./collections/PostCat.ts";
import { PortfolioCategories } from "./collections/PortfolioCat.ts";
import { Portfolio } from "./collections/Portfolio.ts";
import { Leads } from "./collections/Leads.ts";
import { Subscribers } from "./collections/Subscribers.ts";
import { migrations } from "./migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      views: {
        // Replace the default login view with our custom component
        login: {
          path: '/login',
          exact: true,
          Component: {
            path: '/components/ui/sign-in-card',
            exportName: 'Component',
          },
        },
      },
    },
  },
  collections: [Users, Media, Posts, Categories, Portfolio, PortfolioCategories, Leads, Subscribers],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    // No src/ dir in this project, so override Payload's default src/migrations.
    migrationDir: path.resolve(dirname, "migrations"),
    // The Docker build has no database, so pending migrations run on the
    // first Payload init at runtime instead — i.e. on every deploy.
    prodMigrations: migrations,
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),
  sharp: sharp as any,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
  localization: {
    locales: [
      {
        label: "English",
        code: "en",
      },
      {
        label: "Persian",
        code: "fa",
        rtl: true,
      },
      {
        label: "Arabic",
        code: "ar",
        rtl: true,
      },
    ],
    defaultLocale: "en",
  },
});
