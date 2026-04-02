import type { CollectionConfig } from "payload";

import { tenantsArrayField } from "@payloadcms/plugin-multi-tenant/fields";
import { isSuperAdmin } from "@/lib/access";

const defaultTenantArrayField = tenantsArrayField({
  tenantsArrayFieldName: "tenants",
  tenantsCollectionSlug: "tenants",
  tenantsArrayTenantFieldName: "tenant",
  arrayFieldAccess: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
  },
  tenantFieldAccess: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
  },
});

export const Users: CollectionConfig = {
  slug: "users",
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
    update: ({ req, id }) => {
      if (isSuperAdmin(req.user)) {
        return true;
      }
      return id === req.user?.id;
    },
  },
  admin: {
    hidden: ({ user }) => !isSuperAdmin(user),
    useAsTitle: "email",
  },
  auth: {
    verify: {
      generateEmailHTML: (args) => {
        const token = args?.token;
        console.log(
          "[Users Collection] Generating email HTML for token:",
          token,
        );
        const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;
        return `Verify your email: <a href="${url}">${url}</a>`;
      },
    },
    forgotPassword: {
      generateEmailHTML: (args) => {
        const token = args?.token;
        const url = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`;
        return `Reset your password: <a href="${url}">${url}</a>`;
      },
    },

    // loginWithUsername: {
    //   allowEmailLogin: true,
    //   requireEmail: true,
    //   requireUsername: false,
    // },
  },
  hooks: {
    beforeChange: [
      ({ data, req, originalDoc }) => {
        // Prevent non-super-admins from changing email or verified status
        // even if they bypass the UI (works at the API level)
        if (!isSuperAdmin(req.user) && originalDoc) {
          data._verified = originalDoc._verified;
          data.email = originalDoc.email;
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: "username",
      required: true,
      unique: true,
      type: "text",
    },
    {
      admin: {
        position: "sidebar",
      },
      name: "roles",
      type: "select",
      defaultValue: ["user"],
      hasMany: true,
      options: ["super-admin", "user"],
      access: { update: ({ req }) => isSuperAdmin(req.user) },
    },

    // email: locked in UI via readOnly (works for text inputs)
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
      access: {
        update: ({ req }) => isSuperAdmin(req.user),
      },
      admin: {
        readOnly: true, // works correctly for text/email inputs
      },
    },

    // _verified: readOnly doesn't work on HTML checkboxes, so
    // show editable version only to super-admins; hide from others
    {
      name: "_verified",
      type: "checkbox",
      label: "Email Verified",
      access: {
        update: ({ req }) => isSuperAdmin(req.user),
      },
      admin: {
        // position: "sidebar",
        // Only super-admins see this field — they can toggle it intentionally.
        // Regular users get no checkbox to interact with at all.
        condition: (_, __, { user }) => isSuperAdmin(user),
      },
    },

    // Tenants: readOnly:true removes the edit icon from each array row
    {
      ...defaultTenantArrayField,
      admin: {
        ...(defaultTenantArrayField?.admin || {}),
        position: "sidebar",
        readOnly: true, // disables the row edit/delete icons in the UI
      },
    },
  ],
};
