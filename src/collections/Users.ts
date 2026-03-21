import type { CollectionConfig } from "payload";

import { tenantsArrayField } from "@payloadcms/plugin-multi-tenant/fields";

const defaultTenantArrayField = tenantsArrayField({
  tenantsArrayFieldName: "tenants",
  tenantsCollectionSlug: "tenants",
  tenantsArrayTenantFieldName: "tenant",
  arrayFieldAccess: {
    read: () => true,
    create: () => true,
    update: () => true,
  },
  tenantFieldAccess: {
    read: () => true,
    create: () => true,
    update: () => true,
  },
});

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
  },
  auth: {
    verify: {
      generateEmailHTML: (args) => {
        const token = args?.token;
        console.log("[Users Collection] Generating email HTML for token:", token);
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
    },
  ],
};
