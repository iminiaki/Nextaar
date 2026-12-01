import type { CollectionConfig } from "payload";
import { languageField } from "./language-field";
import { revalidateAfterChange, revalidateAfterDelete } from "../lib/revalidate";

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: {
    singular: "Category",
    plural: "Categories",
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "language", "slug"],
    group: "Blog",
  },
  // The same slug can exist once per language.
  indexes: [{ fields: ["language", "slug"], unique: true }],
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  access: {
    read: () => true, // public can read categories
  },
  fields: [
    languageField,
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      index: true,
    },
    {
      name: "description",
      type: "text",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
  ],
};
