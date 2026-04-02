import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

export const Locations: CollectionConfig = {
  slug: "locations",
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },

  admin: {
    hidden: ({ user }) => !isSuperAdmin(user),
    useAsTitle: "name",
  },
  labels: {
    singular: {
      en: "Location",
      am: "ቦታ",
    },
    plural: {
      en: "Locations",
      am: "ቦታዎች",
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
