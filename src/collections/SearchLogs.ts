import type { CollectionConfig } from "payload";
import { isSuperAdmin } from "@/lib/access";

export const SearchLogs: CollectionConfig = {
  slug: "search-logs",
  access: {
    read: ({ req }) => isSuperAdmin(req.user),
    create: () => true,
    update: () => false,
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: "query",
  },
  fields: [
    {
      name: "query",
      type: "text",
      required: true,
      index: true,
    },
    {
      name: "resultCount",
      type: "number",
      required: true,
    },
    {
      name: "tenant",
      type: "relationship",
      relationTo: "tenants",
    },
    {
      name: "user",
      type: "relationship",
      relationTo: "users",
    },
  ],
  timestamps: true,
};
