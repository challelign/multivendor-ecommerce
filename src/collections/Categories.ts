import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

export const Categories: CollectionConfig = {
  slug: "categories",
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
      en: "Category",
      am: "ምድብ",
    },
    plural: {
      en: "Categories",
      am: "ምድቦች",
    },
  },
  hooks: {
    beforeChange: [
      async ({ data, req }) => {
        if (data.parent) {
          const parentId =
            typeof data.parent === "string" ? data.parent : data.parent.id;
          const parentDoc = await req.payload.findByID({
            collection: "categories",
            id: parentId,
          });
          if (parentDoc.parent) {
            throw new Error(
              "Categories can only be nested one level deep (Parent -> Subcategory).",
            );
          }
          data.path = `${parentDoc.slug}/${data.slug}`;
        } else {
          data.path = data.slug;
        }
        return data;
      },
    ],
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
      name: "path",
      type: "text",
      index: true,
      admin: {
        readOnly: true,
        position: "sidebar",
        description:
          "Auto-generated hierarchical path (e.g., electronics/laptops)",
      },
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
