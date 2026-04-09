import { CollectionConfig } from "payload";
import { isSuperAdmin } from "@/lib/access";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: "rating",
    defaultColumns: ["product", "user", "rating", "createdAt"],
    group: "Marketplace",
  },
  labels: {
    singular: {
      en: "Review",
      am: "ግምገማ",
    },
    plural: {
      en: "Reviews",
      am: "ግምገማዎች",
    },
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "user",
          type: "relationship",
          relationTo: "users",
          required: true,
          hasMany: false,
          admin: {
            width: "50%",
          },
        },
        {
          name: "product",
          type: "relationship",
          relationTo: "products",
          required: true,
          hasMany: false,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      name: "rating",
      type: "number",
      required: true,
      min: 1,
      max: 5,
      admin: {
        description: "Rating from 1 to 5 stars",
      },
    },
    {
      name: "comment",
      type: "textarea",
      localized: true,
      label: "Review Comment",
    },
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      admin: {
        description: "Upload photos of the product",
      },
    },
  ],
  timestamps: true,
};
