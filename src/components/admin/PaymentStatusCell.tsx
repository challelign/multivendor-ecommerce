"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "@payloadcms/ui";
import Link from "next/link";

/**
 * PaymentStatusCell
 * 
 * Renders the payment status for a product listing.
 * - Shows "Paid" in green if a payment is linked.
 * - Shows "Free" in bright green if the plan price is 0.
 * - Shows "Pay Now" as a pink link otherwise.
 */
const PaymentStatusCell: React.FC<any> = (props) => {
  const { rowData } = props;
  const { i18n } = useTranslation();
  const currentLocale = i18n.language || "en";

  const [isFree, setIsFree] = useState<boolean | null>(null);

  const isPaid = Boolean(rowData?.payment);
  const productId = rowData?.id;
  const planId =
    typeof rowData?.pricingPlan === "string"
      ? rowData.pricingPlan
      : rowData?.pricingPlan?.id || rowData?.pricingPlan?.value;

  useEffect(() => {
    // If it's already paid, we don't need to check the plan price for "Free" status
    if (isPaid) return;
    if (!planId) return;

    // Check if the plan is free
    const fetchPlan = async () => {
      try {
        const res = await fetch(`/api/pricing-plans/${planId}?depth=0`);
        if (res.ok) {
          const planData = await res.json();
          setIsFree(planData?.price === 0);
        }
      } catch (error) {
        console.error("[PaymentStatusCell] Error fetching plan:", error);
      }
    };

    fetchPlan();
  }, [planId, isPaid]);

  if (isPaid) {
    return (
      <span style={{ color: "#16a34a", fontWeight: "bold" }}>
        {currentLocale === "am" ? "ተከፍሏል" : "Paid"}
      </span>
    );
  }

  if (isFree) {
    return (
      <span style={{ color: "#22c55e", fontWeight: "800", textTransform: "uppercase", fontSize: "0.8rem" }}>
        {currentLocale === "am" ? "በነፃ" : "Free"}
      </span>
    );
  }

  // Fallback while loading
  if (isFree === null && !isPaid && planId) {
    return <span style={{ color: "#9ca3af", fontSize: "0.8rem" }}>...</span>;
  }

  // Render "Pay Now" link for unpaid, non-free plans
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
      {currentLocale === "am" ? "አሁን ይክፈሉ" : "Pay Now"}
    </Link>
  );
};

export default PaymentStatusCell;
