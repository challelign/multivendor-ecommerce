import type { CollectionConfig } from "payload";

export const Locations: CollectionConfig = {
  slug: "locations",

  admin: {
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },

    {
      name: "parent",
      type: "relationship",
      relationTo: "locations",
      hasMany: false,
      admin: {
        description: "Select parent location (e.g. Amhara)",
      },
      filterOptions: {
        parent: {
          exists: false,
        },
      },
    },
    {
      name: "city",
      type: "join",
      collection: "locations",
      on: "parent",
      hasMany: true,
      admin: {
        description: "Cities in this location",
      },
    },
  ],
};
