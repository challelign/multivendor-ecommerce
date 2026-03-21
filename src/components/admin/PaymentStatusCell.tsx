"use client";

import React from "react";
import { useTranslation } from "@payloadcms/ui";
import Link from "next/link";

const PaymentStatusCell: React.FC<any> = (props) => {
  const { rowData } = props;
  const { i18n } = useTranslation();
  const currentLocale = i18n.language || "en";

  const isPaid = Boolean(rowData?.payment);
  const productId = rowData?.id;
  const planId =
    typeof rowData?.pricingPlan === "string"
      ? rowData.pricingPlan
      : rowData?.pricingPlan?.id || rowData?.pricingPlan?.value;

  if (isPaid) {
    return <span style={{ color: "green", fontWeight: "bold" }}>Paid</span>;
  }

  // Handle localized name
  const productName = (() => {
    const v = rowData?.name;
    if (typeof v === "string") return v;
    if (typeof v === "object" && v !== null) {
      return v[currentLocale] || Object.values(v)[0] || "";
    }
    return "";
  })();

  const query = new URLSearchParams({
    productId: String(productId),
    productName: String(productName),
    planId: String(planId),
  }).toString();

  return (
    <Link
      href={`/${currentLocale}/payment?${query}`}
      style={{
        color: "#e91e63",
        textDecoration: "underline",
        fontWeight: "bold",
      }}
    >
      Pay Now {rowData?.payment}
    </Link>
  );
};

export default PaymentStatusCell;
