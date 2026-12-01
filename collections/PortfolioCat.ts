import type { CollectionConfig } from "payload";
import { revalidateAfterChange, revalidateAfterDelete } from "../lib/revalidate";

export const PortfolioCategories: CollectionConfig = {
  slug: "portfolioCategories",
  labels: {
    singular: "Portfolio Category",
    plural: "Portfolio Categories",
  },
  admin: {
    useAsTitle: "name",
    group: "Portfolio",
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  access: {
    read: () => true,
  },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "description", type: "text", required: false, localized: true },
    { name: "image", type: "upload", relationTo: "media" },
  ],
};


