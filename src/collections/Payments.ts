import type { CollectionConfig } from "payload";
import { onPaymentUpdate } from "../hooks/onPaymentUpdate";
import { isSuperAdmin } from "@/lib/access";

export const Payments: CollectionConfig = {
  slug: "payments",
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },

  admin: {
    hidden: ({ user }) => !isSuperAdmin(user),
    useAsTitle: "transactionId",
    defaultColumns: ["transactionId", "amount", "status", "paymentMethod"],
  },
  labels: {
    singular: {
      en: "Payment",
      am: "ክፍያ",
    },
    plural: {
      en: "Payments",
      am: "ክፍያዎች",
    },
  },
  hooks: {
    afterChange: [onPaymentUpdate],
  },
  fields: [
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      required: true,
    },

    {
      name: "user",
      type: "relationship",
      relationTo: "users",
      required: true,
    },

    {
      name: "pricingPlan",
      type: "relationship",
      relationTo: "pricing-plans",
    },

    {
      name: "amount",
      type: "number",
      required: true,
    },

    {
      name: "currency",
      type: "text",
      defaultValue: "ETB",
      admin: {
        readOnly: true,
      },
    },

    {
      name: "paymentMethod",
      type: "select",
      options: [
        {
          label: "Telebirr",
          value: "telebirr",
        },
        {
          label: "M-Pesa",
          value: "mpesa",
        },
        {
          label: "Chapa",
          value: "chapa",
        },
      ],
    },

    {
      name: "transactionId",
      type: "text",
      required: true,
      unique: true,
    },

    {
      name: "status",
      type: "select",
      options: [
        {
          label: "Initiated",
          value: "initiated",
        },
        {
          label: "Pending",
          value: "pending",
        },
        {
          label: "Success",
          value: "success",
        },
        {
          label: "Failed",
          value: "failed",
        },
      ],
      defaultValue: "initiated",
    },

    {
      name: "merchOrderId",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "orderRequestId",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "prepayId",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "checkoutUrl",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "rawRequest",
      type: "json",
      admin: { readOnly: true },
    },
    {
      name: "rawResponse",
      type: "json",
      admin: { readOnly: true },
    },
    {
      name: "paymentOrderId",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "transId",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "tradeStatus",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "paidAt",
      type: "date",
    },
  ],
};
