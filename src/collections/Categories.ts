import type { CollectionConfig } from "payload";

export const Categories: CollectionConfig = {
  slug: "categories",

  admin: {
    useAsTitle: "name",
  },
  labels: {
    singular: {
      en: "Category",
      am: "ምድብ",
    },
    plural: {
      en: "Categories",
      am: "ምድቦች",
    },
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      localized: true,
      validate: (val: any) => {
        if (typeof val === "object" && val !== null) {
          if (val.en || val.am) return true;
        }
        if (typeof val === "string" && val.length > 0) return true;
        return "Name is required";
      },
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "color",
      type: "text",
    },
    {
      name: "parent",
      type: "relationship",
      relationTo: "categories",
      hasMany: false,
      filterOptions: {
        parent: {
          exists: false,
        },
      },
    },
    {
      name: "subcategories",
      type: "join",
      collection: "categories",
      on: "parent",
      hasMany: true,
    },
    {
      name: "attributes",
      type: "relationship",
      relationTo: "attributes",
      hasMany: true,
      admin: {
        condition: (data) => Boolean(data?.parent),
        description:
          "Select custom attributes (specifications) available for products in this subcategory.",
      },
    },
    {
      name: "variantAttributes",
      type: "relationship",
      relationTo: "attributes",
      hasMany: true,
      admin: {
        condition: (data) => Boolean(data?.parent),
        description:
          "Select attributes used to generate variations (e.g., Size, Color).",
      },
      filterOptions: () => {
        return {
          isVariant: {
            equals: true,
          },
        } as any;
      },
    },
  ],
};
