import { CollectionConfig } from "payload";
import { isSuperAdmin } from "@/lib/access";

export const Conversations: CollectionConfig = {
  slug: "conversations",
  access: {
    read: ({ req }) => {
      if (isSuperAdmin(req.user)) return true;
      if (!req.user) return false;
      return {
        or: [
          {
            buyer: {
              equals: req.user.id,
            },
          },
          {
            seller: {
              equals: req.user.id,
            },
          },
        ],
      } as any;
    },
    create: ({ req }) => !!req.user,
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: "id",
    defaultColumns: ["buyer", "seller", "product", "updatedAt"],
    group: "Marketplace",
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "buyer",
          type: "relationship",
          relationTo: "users",
          required: true,
          hasMany: false,
          admin: { width: "50%" },
        },
        {
          name: "seller",
          type: "relationship",
          relationTo: "users",
          required: true,
          hasMany: false,
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      required: true,
      hasMany: false,
    },
    {
      name: "lastMessage",
      type: "textarea",
      admin: {
        readOnly: true,
      },
    },
  ],
  timestamps: true,
};
