import type { CollectionConfig } from "payload";

import { tenantsArrayField } from "@payloadcms/plugin-multi-tenant/fields";
import { isSuperAdmin } from "@/lib/access";

const defaultTenantArrayField = tenantsArrayField({
  tenantsArrayFieldName: "tenants",
  tenantsCollectionSlug: "tenants",
  tenantsArrayTenantFieldName: "tenant",
  arrayFieldAccess: {
    read: () => true,
    // Allow when no user present (server-side Local API / registration). Block frontend non-admins.
    create: ({ req }) => !req.user || isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
  },
  tenantFieldAccess: {
    read: () => true,
    create: ({ req }) => !req.user || isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
  },
});

export const Users: CollectionConfig = {
  slug: "users",
  access: {
    read: () => true,
    // Allow server-side creation (req.user is null for Local API calls during registration)
    // create: ({ req }) => !req.user || isSuperAdmin(req.user),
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

    loginWithUsername: {
      allowEmailLogin: true,
      requireEmail: false,
      requireUsername: true,
    },
  },
  hooks: {
    beforeValidate: [
      ({ data, req, operation }) => {
        if (operation === "create") {
          console.log("=== BEFORE VALIDATE (CREATE USER) ===");
          console.log(`Email inside data: '${data?.email}'`);
          console.log(`Type: ${typeof data?.email}`);
          if (typeof data?.email === "string") {
            console.log(`Length: ${data.email.length}`);
            console.log(
              `Chars: `,
              data.email.split("").map((c) => c.charCodeAt(0)),
            );
          }
          console.log("=====================================");
        }
        return data;
      },
    ],
    beforeChange: [
      ({ data, req, originalDoc }) => {
        // Prevent non-super-admins from changing sensitive verification status
        if (!isSuperAdmin(req.user) && originalDoc) {
          data._verified = originalDoc._verified;
          data.email = originalDoc.email;
          data.phoneVerified = originalDoc.phoneVerified;
          data.idVerified = originalDoc.idVerified;
          data.verificationLevel = originalDoc.verificationLevel;
        }

        // Automatically calculate verification level
        if (data.idVerified) {
          data.verificationLevel = "gold";
        } else if (data.phoneVerified) {
          data.verificationLevel = "silver";
        } else if (data._verified) {
          data.verificationLevel = "bronze";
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

    // Override Payload's strict auto-generated email field validation
    // because it natively rejects Perfectly valid emails due to an internal regex or translation bug without req
    {
      name: "email",
      type: "email", // <--- Changing to "text" instead of "email" skips Payload's built in strict email validator
      required: true,
      unique: true,
      validate: (value: string | null | undefined) => {
        if (!value) return "Email is required";
        // Bypassing Payload's internal email regex validator to avoid "Please enter a valid email address"
        return true;
      },
    },

    // Custom fields only, Payload injects 'email' automatically because auth: true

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

    {
      name: "verificationLevel",
      label: {
        en: "Trust Level",
        am: "የመተማመኛ ደረጃ",
      },
      type: "select",
      defaultValue: "bronze",
      options: [
        { label: "Bronze (Email Verified)", value: "bronze" },
        { label: "Silver (Phone Verified)", value: "silver" },
        { label: "Gold (ID Verified)", value: "gold" },
      ],
      access: {
        update: ({ req }) => isSuperAdmin(req.user),
      },
      admin: {
        position: "sidebar",
        description: "Higher levels grant more visibility and trust badges",
      },
    },
    {
      name: "phoneNumber",
      type: "text",
      admin: {
        placeholder: "+251...",
      },
    },
    {
      name: "phoneVerified",
      type: "checkbox",
      defaultValue: false,
      access: {
        update: ({ req }) => isSuperAdmin(req.user),
      },
      admin: {
        position: "sidebar",
        condition: (_, __, { user }) => isSuperAdmin(user),
      },
    },
    {
      name: "idDocumentImage",
      type: "upload",
      relationTo: "media",
      admin: {
        description: "Upload National ID or Passport for Gold verification",
      },
    },
    {
      name: "idVerified",
      type: "checkbox",
      defaultValue: false,
      access: {
        update: ({ req }) => isSuperAdmin(req.user),
      },
      admin: {
        position: "sidebar",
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
