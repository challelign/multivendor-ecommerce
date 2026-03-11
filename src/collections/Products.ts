import type { CollectionConfig } from "payload";
import { validateProductAttributes } from "../hooks/validateProductAttributes";

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    useAsTitle: "name",
  },
  labels: {
    singular: {
      en: "Product",
      am: "ምርት",
    },
    plural: {
      en: "Products",
      am: "ምርቶች",
    },
  },
  hooks: {
    beforeChange: [validateProductAttributes],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Basic Info",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "name",
                  type: "text",
                  required: true,
                  localized: true,
                  admin: {
                    width: "50%",
                  },
                },
                {
                  name: "price",
                  type: "number",
                  required: true,
                  admin: {
                    description: "Price in ETB",
                    width: "50%",
                  },
                },
              ],
            },
            {
              name: "description",
              type: "textarea",
              required: true,
              localized: true,
            },
            {
              type: "row",
              fields: [
                {
                  name: "category",
                  type: "relationship",
                  relationTo: "categories",
                  hasMany: false,
                  required: true,
                  admin: {
                    width: "50%",
                  },
                  filterOptions: {
                    parent: {
                      exists: false,
                    },
                  },
                },
                {
                  name: "subcategory",
                  type: "relationship",
                  relationTo: "categories",
                  hasMany: false,
                  // required: true,
                  admin: {
                    width: "50%",
                    condition: (data) => Boolean(data?.category),
                  },
                  filterOptions: ({ data }) => {
                    if (!data?.category) {
                      return {
                        id: {
                          exists: false,
                        },
                      } as any;
                    }
                    return {
                      parent: {
                        equals:
                          typeof data.category === "string"
                            ? data.category
                            : data.category.id,
                      },
                    } as any;
                  },
                },
              ],
            },

            {
              name: "specificationsData",
              type: "json",
              admin: {
                components: {
                  Field: "/components/admin/DynamicAttributes#default",
                },
              },
            },
            {
              name: "variantsData",
              type: "json",
              admin: {
                components: {
                  Field: "/components/admin/DynamicVariants#default",
                },
              },
            },
          ],
        },
        {
          label: "Media & Details",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  admin: {
                    width: "50%",
                  },
                },
                {
                  name: "refundPolicy",
                  type: "select",
                  options: [
                    "30-day",
                    "14-day",
                    "7-day",
                    "3-day",
                    "1-day",
                    "no-refunds",
                  ],
                  defaultValue: "30-day",
                  admin: {
                    width: "50%",
                  },
                },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "location",
                  type: "relationship",
                  relationTo: "locations",
                  hasMany: false,
                  required: true,
                  admin: {
                    width: "50%",
                  },
                  filterOptions: {
                    parent: {
                      exists: false,
                    },
                  },
                },
                {
                  name: "city",
                  type: "relationship",
                  relationTo: "locations",
                  hasMany: false,
                  // required: true,
                  admin: {
                    width: "50%",
                    condition: (data) => Boolean(data?.location),
                    description: "Select city based on location",
                  },
                  filterOptions: ({ data }) => {
                    if (!data?.location) {
                      return {
                        id: {
                          exists: false,
                        },
                      } as any;
                    }
                    return {
                      parent: {
                        equals:
                          typeof data.location === "string"
                            ? data.location
                            : data.location.id,
                      },
                    } as any;
                  },
                },
              ],
            },
            {
              name: "tags",
              type: "relationship",
              relationTo: "tags",
              required: true,
              hasMany: true,
            },
          ],
        },
      ],
    },
  ],
};
