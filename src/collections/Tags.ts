import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

export const Tags: CollectionConfig = {
  slug: "tags",
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: "name",
    hidden: ({ user }) => !isSuperAdmin(user),
  },
  labels: {
    singular: {
      en: "Tag",
      am: "መለያ",
    },
    plural: {
      en: "Tags",
      am: "መለያዎች",
    },
  },

  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      unique: true,
      localized: true,
      validate: (val: any) => {
        if (typeof val === "object" && val !== null) {
          if (val.en || val.am) return true;
        }
        if (typeof val === "string" && val.length > 0) return true;
        return "Name is required";
      },
    },
    /**
     * Bidirectional relationship risks data inconsistency.
Both Tags.products and Products.tags (in src/collections/Products.ts) independently store the many-to-many relationship. Payload does not automatically synchronize these — updating one side won't reflect on the other. This will lead to stale/conflicting data.
     */
    {
      name: "products",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
    },
  ],
};
