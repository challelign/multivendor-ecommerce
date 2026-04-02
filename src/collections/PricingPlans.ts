import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

// 5 days  → 10 ETB
// 10 days → 20 ETB
// 15 days → 30 ETB
// 30 days → 50 ETB

export const PricingPlans: CollectionConfig = {
  slug: "pricing-plans",
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },

  admin: {
    hidden: ({ user }) => !isSuperAdmin(user),
    useAsTitle: "name",
    defaultColumns: ["name", "durationDays", "price", "isActive"],
  },
  labels: {
    singular: {
      en: "Pricing Plan",
      am: "የዋጋ እቅድ",
    },
    plural: {
      en: "Pricing Plans",
      am: "የዋጋ እቅዶች",
    },
  },
  fields: [
    {
      name: "name",
      type: "text",
      unique: true,
      required: true,
      localized: true,
    },

    {
      name: "durationDays",
      label: "Listing Duration",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description:
          "Pricing Plan naming look like this free for 1,5,10,15 and more",
      },
    },

    {
      name: "price",
      type: "number",
      required: true,
      admin: {
        description: "Price in ETB",
      },
    },

    {
      name: "currency",
      type: "text",
      defaultValue: "ETB",
      admin: {
        readOnly: true,
      },
    },

    {
      name: "features",
      type: "array",
      fields: [
        {
          name: "feature",
          type: "text",
        },
      ],
    },

    {
      name: "isActive",
      type: "checkbox",
      defaultValue: true,
    },
  ],
};
