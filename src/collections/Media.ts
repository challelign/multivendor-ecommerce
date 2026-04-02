import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    hidden: ({ user }) => !isSuperAdmin(user),
  },
  hooks: {
    beforeValidate: [
      ({ data, req }) => {
        const dataToUpdate = data || ({} as any);
        if (req.file && !dataToUpdate.alt) {
          // Use filename without extension as default alt text
          const filename = req.file.name;
          const defaultAlt =
            filename.split(".").slice(0, -1).join(".") || filename;
          return {
            ...dataToUpdate,
            alt: defaultAlt,
          };
        }
        return dataToUpdate;
      },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
  ],
  upload: true,
};
