"use client";

import React, { useEffect, useState } from "react";
import { useFormFields } from "@payloadcms/ui";

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  durationDays: string;
  isActive: boolean;
}

const PriceDisplay: React.FC = () => {
  const pricingPlanField = useFormFields(([f]) => f.pricingPlan);
  const [plan, setPlan] = useState<PricingPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const planId = (() => {
    const v = pricingPlanField?.value;
    if (!v) return null;
    return typeof v === "object" && v !== null
      ? ((v as any)?.id ?? (v as any)?.value)
      : v;
  })();

  useEffect(() => {
    if (!planId) {
      setPlan(null);
      return;
    }
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/pricing-plans/${planId}?depth=0`);
        if (res.ok) {
          const data: PricingPlan = await res.json();
          setPlan(data);
        } else {
          setPlan(null);
        }
      } catch (error) {
        console.error("[PriceDisplay] Error fetching plan:", error);
        setPlan(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [planId]);

  if (!planId) return null;

  if (loading) {
    return (
      <div
        style={{
          padding: "12px 16px",
          color: "var(--theme-text-400)",
          fontStyle: "italic",
          fontSize: "0.9rem",
        }}
      >
        Loading plan details…
      </div>
    );
  }

  if (!plan) return null;

  return (
    <div
      style={{
        marginTop: "8px",
        padding: "16px 20px",
        border: "1px solid var(--theme-elevation-200)",
        borderRadius: "6px",
        backgroundColor: "var(--theme-elevation-50)",
        display: "flex",
        gap: "32px",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <div>
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--theme-text-400)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "4px",
          }}
        >
          Plan
        </div>
        <div
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--theme-text)",
          }}
        >
          {plan.name}
        </div>
      </div>

      <div>
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--theme-text-400)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "4px",
          }}
        >
          Duration
        </div>
        <div
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--theme-text)",
          }}
        >
          {plan.durationDays} Days
        </div>
      </div>

      <div>
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--theme-text-400)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "4px",
          }}
        >
          Amount to Pay
        </div>
        <div
          style={{
            fontSize: "1.4rem",
            fontWeight: 700,
            color:
              plan.price === 0
                ? "var(--theme-success-500, #22c55e)"
                : "var(--theme-text)",
          }}
        >
          {plan.price === 0
            ? "Free"
            : `${plan.price.toLocaleString()} ${plan.currency ?? "ETB"}`}
        </div>
      </div>
    </div>
  );
};

export default PriceDisplay;
