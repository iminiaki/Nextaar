import type { CollectionConfig } from "payload";

/**
 * Contact-form enquiries. Written only by the server action in app/actions.ts (local API,
 * overrideAccess); Payload's default access means the public REST/GraphQL API cannot read or create them.
 */
export const Leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Lead", plural: "Leads" },
  admin: {
    useAsTitle: "name",
    group: "Inbox",
    defaultColumns: ["name", "company", "service", "status", "createdAt"],
    description: "Enquiries sent from the website contact form.",
  },
  defaultSort: "-createdAt",
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      required: true,
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Proposal sent", value: "proposal" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "name", type: "text", required: true },
    { name: "company", type: "text" },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text" },
    {
      name: "service",
      type: "select",
      options: [
        { label: "Web development", value: "web-development" },
        { label: "Design", value: "design" },
        { label: "SEO, AEO and GEO", value: "seo-aeo-geo" },
        { label: "Ad campaigns", value: "ad-campaigns" },
        { label: "Not sure yet", value: "not-sure" },
      ],
    },
    { name: "message", type: "textarea", required: true },
    {
      type: "row",
      admin: { position: "sidebar" },
      fields: [
        { name: "locale", type: "text", admin: { readOnly: true } },
        { name: "source", type: "text", admin: { readOnly: true, description: "Page the form was sent from" } },
      ],
    },
  ],
  timestamps: true,
};
