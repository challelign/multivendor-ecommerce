"use client";

import React, { useEffect, useState } from "react";
import {
  useFormFields,
  useDocumentInfo,
  useTranslation,
  useForm,
} from "@payloadcms/ui";
import { useRouter, usePathname } from "next/navigation";

/**
 * PaymentRedirect Component
 *
 * Automatically redirects the user to the payment page after a successful
 * product creation or update if no successful payment is linked to the product.
 *
 * Uses a combination of form state monitoring and DOM click listeners to ensure
 * redirection triggers even if Payload's internal state updates are not perfectly
 * synchronized with the component.
 */
const PaymentRedirect: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const { id: docId } = useDocumentInfo();
  const { i18n } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const form = useForm();

  const f = form as any;
  const processing = f.processing || false;
  const currentLocale = i18n.language || "en";

  const nameField = useFormFields(([f]) => f.name);
  const pricingPlanField = useFormFields(([f]) => f.pricingPlan);
  const paymentField = useFormFields(([f]) => f.payment);

  const [clickTrigger, setClickTrigger] = useState(0);

  const CLICKED_SAVE_KEY = "payload_redir_clicked_save";
  const CREATING_FLAG = "payload_redir_creating";
  const PREVENT_REDIRECT_KEY = (id: string) => `payload_redir_prevent_${id}`;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 1. Detect "Save" or "Create" button clicks to initiate monitoring
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isSaveButton =
        target.classList.contains("form-submit") ||
        target.closest(".form-submit") ||
        ((target.innerText === "Save" || target.innerText === "Create") &&
          !target.closest(".dynamic-variants-card")); // Avoid buttons inside our variants component

      if (isSaveButton) {
        sessionStorage.setItem(CLICKED_SAVE_KEY, "true");

        // Clear the prevent flag if we are explicitly clicking Save/Create again
        if (docId) {
          sessionStorage.removeItem(PREVENT_REDIRECT_KEY(String(docId)));
        }

        // Force a re-render to trigger the monitoring effect
        setClickTrigger((prev) => prev + 1);

        // Fallback: If no state change is detected within 3 seconds, perform a check anyway
        setTimeout(() => {
          if (sessionStorage.getItem(CLICKED_SAVE_KEY) === "true") {
            triggerCheck();
          }
        }, 3000);
      }
    };

    window.addEventListener("click", handleClick, true);
    return () => window.removeEventListener("click", handleClick, true);
  }, [docId]);

  // 2. Monitor form state and docId transitions
  useEffect(() => {
    const wasSavingByClick =
      sessionStorage.getItem(CLICKED_SAVE_KEY) === "true";
    const wasCreating = sessionStorage.getItem(CREATING_FLAG) === "true";

    // Handle initial state on the "Create" page
    if (!docId) {
      if (!wasCreating) sessionStorage.setItem(CREATING_FLAG, "true");
      return;
    }

    // Detect completion of the "Create" flow (docId became available)
    if (wasCreating && docId) {
      sessionStorage.removeItem(CREATING_FLAG);
      triggerCheck();
      return;
    }

    // Detect completion of the "Update" flow (processing ended after a click)
    if (wasSavingByClick && !processing && docId) {
      const timeout = setTimeout(() => {
        triggerCheck();
        sessionStorage.removeItem(CLICKED_SAVE_KEY);
      }, 1000); // 1-second buffer for data consistency

      return () => clearTimeout(timeout);
    }
  }, [docId, processing, clickTrigger]);

  const triggerCheck = async () => {
    const planId = (() => {
      const v = pricingPlanField?.value;
      if (!v) return null;
      if (typeof v === "string") return v;
      if (typeof v === "object") return (v as any)?.id ?? (v as any)?.value;
      return null;
    })();

    if (!docId || !planId) {
      sessionStorage.removeItem(CLICKED_SAVE_KEY);
      return;
    }

    // Check if we've already prevented a redirect for this document (e.g. user clicked back)
    if (sessionStorage.getItem(PREVENT_REDIRECT_KEY(String(docId)))) {
      console.log(
        "[PaymentRedirect] Skipping redirect: User recently navigated back or already handled.",
      );
      sessionStorage.removeItem(CLICKED_SAVE_KEY);
      return;
    }

    const isPaymentMissing = !paymentField?.value;
    const isCreatePage = pathname?.endsWith("/create");

    // CRITICAL: If we are on the 'create' page but have a docId,
    // Payload is about to redirect us to the 'edit' page.
    // We MUST NOT trigger our redirect now, or we'll cause a race condition/alert loop.
    if (isCreatePage && docId) {
      console.log(
        "[PaymentRedirect] Avoiding redirect on 'create' page to allow Payload to finish navigation.",
      );
      return;
    }

    // Only proceed if payment is missing
    if (!isPaymentMissing) {
      sessionStorage.removeItem(CLICKED_SAVE_KEY);
      return;
    }

    try {
      // Fetch plan details to check if it's free
      const res = await fetch(`/api/pricing-plans/${planId}?depth=0`);
      if (!res.ok) {
        console.error("[PaymentRedirect] Failed to fetch pricing plan details");
        return;
      }

      const planData = await res.json();
      const isFree = planData?.price === 0;

      if (isFree) {
        console.log(
          "[PaymentRedirect] Skipping redirect: Pricing plan is free.",
        );
        sessionStorage.removeItem(CLICKED_SAVE_KEY);
        return;
      }

      // Prepare redirection URL
      const productName = (() => {
        const v = nameField?.value;
        if (typeof v === "string") return v;
        if (typeof v === "object" && v !== null) {
          const localizedValue = v as Record<string, string>;
          return (
            localizedValue[currentLocale] ||
            Object.values(localizedValue)[0] ||
            ""
          );
        }
        return "";
      })();

      const params = new URLSearchParams({
        productId: String(docId),
        productName: String(productName),
        planId: String(planId),
      });

      // Mark this document as "back button protected" before redirecting.
      // This ensures that when the user clicks 'Back', they don't get immediately sent back to payment.
      sessionStorage.setItem(PREVENT_REDIRECT_KEY(String(docId)), "true");

      console.log(
        `[PaymentRedirect] Redirecting to payment for product: ${docId}`,
      );

      // 1. Manually tell Payload the form is NO LONGER MODIFIED.
      // This suppresses the "Leave site? Changes you made may not be saved" browser alert.
      const formAny = form as any;
      if (formAny && typeof formAny.dispatch === "function") {
        formAny.dispatch({
          type: "SET_MODIFIED",
          modified: false,
        });
      }

      // 2. Extra safety: Clear any browser-level navigation blocks
      window.onbeforeunload = null;

      // 3. Use the router for a cleaner client-side navigation.
      // We add a longer delay to ensure the Edit page state is fully stable.
      setTimeout(() => {
        const targetUrl = `/${currentLocale}/payment?${params.toString()}`;
        console.log(`[PaymentRedirect] Pushing URL: ${targetUrl}`);
        router.push(targetUrl);
      }, 1000);
    } catch (error) {
      console.error("[PaymentRedirect] Error during redirection check:", error);
    }
  };

  if (!isMounted) return null;

  // The component is a logical field and should not render anything in the UI
  return null;
};

export default PaymentRedirect;
