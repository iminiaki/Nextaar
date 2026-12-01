import type { CollectionConfig, FieldHook } from "payload";
import { indexNowAfterChange } from "../lib/indexnow";
import { languageField } from "./language-field";
import { revalidateAfterChange, revalidateAfterDelete } from "../lib/revalidate";

function extractPlainTextFromLexical(value: any): string {
  if (!value) return "";
  const collectedText: string[] = [];

  const walk = (node: any) => {
    if (!node) return;
    if (Array.isArray(node)) {
      for (const child of node) walk(child);
      return;
    }
    if (typeof node === "object") {
      if (typeof node.text === "string") {
        collectedText.push(node.text);
      }
      for (const key of Object.keys(node)) {
        if (key === "text") continue;
        const child = (node as any)[key];
        if (child && typeof child === "object") walk(child);
      }
      return;
    }
  };

  walk(value);
  return collectedText.join(" ");
}

export const Posts: CollectionConfig = {
  slug: "posts",
  // access: {
  //   read: () => true,
  // },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true;

      return {
        _status: {
          equals: "published",
        },
      };
    },
  },
  hooks: {
    afterChange: [indexNowAfterChange("posts", "/blog"), revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
    beforeChange: [
      async ({ data, context }) => {
        // Calculate reading time from richText `body`
        let plainText = "";

        // Prefer data.body from the incoming document
        const incomingBody = data?.body as any;
        if (typeof incomingBody === "string") {
          plainText = incomingBody;
        } else if (incomingBody) {
          plainText = extractPlainTextFromLexical(incomingBody);
        } else if ((context as any)?.internal?.richText?.body) {
          // Fallback to editor context if needed
          plainText = extractPlainTextFromLexical(
            (context as any).internal.richText.body
          );
        }

        const words = plainText?.trim()?.split(/\s+/).filter(Boolean) || [];
        const readingTime = Math.max(1, Math.ceil(words.length / 200));

        if (data) {
          (data as any).readingTime = readingTime;
        }

        return data;
      },
    ],
  },

  admin: {
    preview: (doc) => {
      const { id, slug, language } = doc as any;
      const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
      const token = process.env.DRAFT_SECRET || "dev-secret";
      const loc = typeof language === "string" ? language : "en";
      const idParam = id ? `&id=${encodeURIComponent(String(id))}` : "";
      return `${base}/api/draft?secret=${encodeURIComponent(token)}&slug=${encodeURIComponent(
        String(slug || "untitled")
      )}&locale=${encodeURIComponent(loc)}${idParam}`;
    },
    useAsTitle: "title",
    defaultColumns: ["title", "language", "_status", "updatedAt"],
    listSearchableFields: ["title", "slug"],
    group: "Blog",
  },
  // A slug only has to be unique within its language.
  indexes: [{ fields: ["language", "slug"], unique: true }],
  versions: {
    drafts: {
      autosave: true,
    },
  },
  fields: [
    languageField,
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      index: true,
      admin: {
        position: "sidebar",
        // readOnly: true,
        // condition: () => false, // hide from admin UI; generated automatically
      },
      hooks: {
        beforeValidate: [
          (
            (fallbackField: string = "title"): FieldHook =>
            ({ value, data, originalDoc, req }) => {
              const slugify = (val: string): string => {
                const base = (val || "")
                  .toString()
                  .normalize("NFKD")
                  .trim()
                  .toLowerCase();
                const dashed = base.replace(/[\s_]+/g, "-");
                const cleaned = dashed.replace(/[^\p{L}\p{N}-]+/gu, "");
                const collapsed = cleaned
                  .replace(/-+/g, "-")
                  .replace(/^-|-$/g, "");
                return collapsed || "untitled";
              };

              if (typeof value === "string" && value.trim() !== "") {
                return slugify(value);
              }

              const locale = (req as any)?.locale as string | undefined;
              const titleField: unknown =
                (data as any)?.[fallbackField] ??
                (originalDoc as any)?.[fallbackField];

              let source: string | undefined;
              if (typeof titleField === "string") {
                source = titleField;
              } else if (
                titleField &&
                typeof titleField === "object" &&
                typeof locale === "string"
              ) {
                const localizedTitle = (titleField as Record<string, unknown>)[
                  locale
                ];
                if (typeof localizedTitle === "string") source = localizedTitle;
              }

              if (typeof source === "string" && source.trim() !== "") {
                return slugify(source);
              }

              return value;
            }
          )(),
        ],
      },
    },
    {
      name: "categories",
      type: "relationship",
      relationTo: "categories" as any,
      hasMany: true,
      required: false,
      // Only categories of the post's own language.
      filterOptions: ({ data }) =>
        data?.language ? { language: { equals: data.language } } : true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "excerpt",
      type: "text",
    },

    {
      name: "body",
      type: "richText",
      // Uses root editor (payload.config.ts) with Table + FAQ + FixedToolbar
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
    },
    {
      name: "readingTime",
      type: "number",
    },
    {
  name: "seo",
  type: "group",
  fields: [
    { name: "metaTitle", type: "text" },
    { name: "metaDescription", type: "textarea" },
    { name: "metaKeywords", type: "text" },
  ],
},
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      admin: { position: "sidebar" },
    },
  ],
  
};
