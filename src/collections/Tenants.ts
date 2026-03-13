import { CollectionConfig } from "payload";

export const Tenants: CollectionConfig = {
  slug: "tenants",

  admin: {
    useAsTitle: "slug",
  },
  labels: {
    singular: {
      en: "Store",
      am: "ሱቅ",
    },
    plural: {
      en: "Stores",
      am: "ሱቆች",
    },
  },
  fields: [
    {
      name: "name",
      required: true,
      type: "text",
      localized: true,
      label: "Store Name",
      admin: {
        description: "This is the name of the store (e.g. Hien's Store)",
      },
      validate: (val: any) => {
        if (typeof val === "object" && val !== null) {
          if (val.en || val.am) return true;
        }
        if (typeof val === "string" && val.length > 0) return true;
        return "Store name is required";
      },
    },
    {
      name: "slug",
      type: "text",
      index: true,
      required: true,
      unique: true,

      admin: {
        description:
          "This is the subdomain for the store (e.g. [slug].hulubedej.com)",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "stripeAccountId",
      type: "text",
      required: true,

      admin: {
        description: "Stripe Account ID associated with your product store",
      },
    },
    {
      name: "stripeDetailsSubmitted",
      type: "checkbox",

      admin: {
        readOnly: true,
        description:
          "You cannot create product until you submit your Stripe details",
      },
    },
    {
      name: "themeColor",
      type: "text",
      admin: {
        description: "Primary brand color (Hex Code) for this store's theme.",
      },
    },
  ],
};
