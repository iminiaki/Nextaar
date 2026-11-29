import type { CollectionConfig } from "payload";

/** Newsletter sign-ups from the site footer. Written only by app/actions.ts; admin-only otherwise. */
export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  labels: { singular: "Subscriber", plural: "Subscribers" },
  admin: {
    useAsTitle: "email",
    group: "Inbox",
    defaultColumns: ["email", "locale", "createdAt"],
    description: "Newsletter sign-ups from the website footer.",
  },
  defaultSort: "-createdAt",
  fields: [
    { name: "email", type: "email", required: true, unique: true },
    { name: "locale", type: "text", admin: { readOnly: true } },
  ],
  timestamps: true,
};
