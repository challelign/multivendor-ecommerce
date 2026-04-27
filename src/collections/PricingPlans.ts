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

    /*
  Tier	Boost Level	Result
  Free / Standard	0	Default placement (Neutral).
  Silver / Pro	10	Appears above all Free listings.
  Gold / Business	20	Appears above Silver and Free listings.
  Platinum / Diamond	100	Reserved for "Sponsored" or top-tier partners.
  💡 Why use increments of 10?
  By using 10, 20, 30 instead of 1, 2, 3, you give yourself "room" to add intermediate tiers later. For example, if you decide to add a "Gold Plus" tier later, you can give it a level of 25 without having to re-adjust all your other plans.

  Summary: Use 0 for your basic/free plan, and go up to 10, 20, or 30 for your paid plans. Any product with a higher number will "jump" to the top of the search results!
    */
    {
      name: "boostLevel",
      label: {
        en: "Visibility Boost Level",
        am: "የታይነት ማሳደጊያ ደረጃ",
      },
      type: "number",
      defaultValue: 0,
      admin: {
        description:
          "Higher levels appear first in search results (0 = neutral)",
      },
    },
    {
      name: "isActive",
      type: "checkbox",
      defaultValue: true,
    },
  ],
};
