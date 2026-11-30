import type { Field } from "payload"

export const CONTENT_LANGUAGES = [
  { label: "English", value: "en" },
  { label: "فارسی (Persian)", value: "fa" },
  { label: "العربية (Arabic)", value: "ar" },
] as const

/**
 * Blog posts and categories are written separately per language (not translations of one
 * another), so each record belongs to exactly one language and shows only on that site.
 */
export const languageField: Field = {
  name: "language",
  type: "select",
  required: true,
  defaultValue: "en",
  index: true,
  options: CONTENT_LANGUAGES.map((l) => ({ ...l })),
  admin: {
    position: "sidebar",
    description: "The site this appears on: English (/), Persian (/fa) or Arabic (/ar).",
  },
}
