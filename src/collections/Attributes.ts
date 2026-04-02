import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

export const Attributes: CollectionConfig = {
  slug: "attributes",
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },

  admin: {
    hidden: ({ user }) => !isSuperAdmin(user),
    useAsTitle: "name",
    defaultColumns: ["name", "fieldType", "required"],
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
    },
    {
      name: "fieldType",
      type: "select",
      required: true,
      options: [
        { label: "Text", value: "text" },
        { label: "Number", value: "number" },
        { label: "Select (Dropdown)", value: "select" },
        { label: "Checkbox (Boolean)", value: "checkbox" },
        { label: "Textarea", value: "textarea" },
      ],
      defaultValue: "text",
    },
    {
      name: "options",
      type: "array",
      admin: {
        condition: (data) => data.fieldType === "select",
        description: "Define options for the select field",
      },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
          localized: true,
          validate: (val: any) => {
            if (typeof val === "object" && val !== null) {
              if (val.en || val.am) return true;
            }
            if (typeof val === "string" && val.length > 0) return true;
            return "Label is required";
          },
        },
        {
          name: "value",
          type: "text",
          required: true,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "required",
          type: "checkbox",
          defaultValue: false,
        },
        {
          name: "filterable",
          type: "checkbox",
          defaultValue: true,
        },
        {
          name: "searchable",
          type: "checkbox",
          defaultValue: true,
        },
        {
          name: "isVariant",
          type: "checkbox",
          defaultValue: false,
          admin: {
            description:
              "Can this attribute be used to create product variants? (e.g. Size, Color)",
          },
        },
      ],
    },
  ],
};
