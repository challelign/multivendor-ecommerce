"use client";

import React, { useEffect, useRef, useState } from "react";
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
 * Redirects to the payment page after a product save when no payment is linked.
 *
 * Fix 1 – "Leave site?" dialog:
 *   Before calling router.push we dispatch SET_MODIFIED=false and clear
 *   window.onbeforeunload, then wait one animation frame so the React/browser
 *   state flushes before navigation starts.
 *
 * Fix 2 – Media upload false trigger:
 *   The CLICKED_SAVE_KEY session flag is ONLY set when the user clicks an actual
 *   Save / Create button (not upload-related buttons). A ref (`saveClicked`)
 *   tracks this within the current render cycle so race conditions can't reuse a
 *   stale sessionStorage value from a previous save.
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

  // In-memory flag: avoids relying solely on sessionStorage for the current session
  const saveClickedRef = useRef(false);
  const redirectingRef = useRef(false);

  const [clickTrigger, setClickTrigger] = useState(0);

  const CLICKED_SAVE_KEY = "payload_redir_clicked_save";
  const CREATING_FLAG = "payload_redir_creating";
  const PREVENT_REDIRECT_KEY = (id: string) => `payload_redir_prevent_${id}`;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ─── 1. Detect actual Save / Create button clicks ───────────────────────────
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Exclude upload-related buttons (Browse, Upload, Remove, etc.)
      const isUploadArea =
        target.closest(".upload__toggler") ||
        target.closest(".file-details") ||
        target.closest("[class*='upload']") ||
        target.closest("[class*='media']") ||
        target.closest(".dropzone") ||
        target.closest(".list-controls") ||
        target.closest(".relationship") ||
        // Exclude any button inside a drawer/modal (media library drawer)
        target.closest("[id*='drawer']") ||
        target.closest("[class*='drawer']");

      if (isUploadArea) return;

      const isSaveButton =
        target.classList.contains("form-submit") ||
        target.closest(".form-submit") ||
        ((target.innerText === "Save" || target.innerText === "Create") &&
          !target.closest(".dynamic-variants-card"));

      if (isSaveButton) {
        saveClickedRef.current = true;
        sessionStorage.setItem(CLICKED_SAVE_KEY, "true");

        if (docId) {
          sessionStorage.removeItem(PREVENT_REDIRECT_KEY(String(docId)));
        }

        setClickTrigger((prev) => prev + 1);

        // Fallback check after 4 s if processing never fires
        setTimeout(() => {
          if (sessionStorage.getItem(CLICKED_SAVE_KEY) === "true") {
            triggerCheck();
          }
        }, 4000);
      }
    };

    window.addEventListener("click", handleClick, true);
    return () => window.removeEventListener("click", handleClick, true);
  }, [docId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── 2. Monitor form state / docId transitions ──────────────────────────────
  useEffect(() => {
    const wasSavingByClick =
      saveClickedRef.current ||
      sessionStorage.getItem(CLICKED_SAVE_KEY) === "true";
    const wasCreating = sessionStorage.getItem(CREATING_FLAG) === "true";

    // On the "Create" page, just mark that we are creating
    if (!docId) {
      if (!wasCreating) sessionStorage.setItem(CREATING_FLAG, "true");

      // ── Fix: suppress "Leave site?" when Payload navigates from /create → /edit ──
      // As soon as the Save finishes (processing flips back to false) on the create
      // page, immediately clear the form's modified flag so the browser unload
      // guard doesn't fire when Payload does its own router.push.
      if (wasSavingByClick && !processing) {
        const formAny = form as any;
        if (formAny && typeof formAny.dispatch === "function") {
          formAny.dispatch({ type: "SET_MODIFIED", modified: false });
        }
        window.onbeforeunload = null;
      }

      return;
    }

    // Detect transition from Create → Edit (docId just appeared)
    if (wasCreating && docId) {
      sessionStorage.removeItem(CREATING_FLAG);
      
      // DISPATCH IMMEDIATELY to try and stop the initial navigation prompt
      const formAny = form as any;
      if (formAny && typeof formAny.dispatch === "function") {
        formAny.dispatch({ type: "SET_MODIFIED", modified: false });
      }

      // Give Payload more time (2s) to finish its own navigation to the edit route before we redirect
      setTimeout(() => triggerCheck(), 2000);
      return;
    }

    // Detect end of an explicit Save on the edit page
    if (wasSavingByClick && !processing && docId) {
      const timeout = setTimeout(() => {
        triggerCheck();
        saveClickedRef.current = false;
        sessionStorage.removeItem(CLICKED_SAVE_KEY);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [docId, processing, clickTrigger]); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── triggerCheck ────────────────────────────────────────────────────────────
  const triggerCheck = async () => {
    // Prevent double-firing
    if (redirectingRef.current) return;

    const planId = (() => {
      const v = pricingPlanField?.value;
      if (!v) return null;
      if (typeof v === "string") return v;
      if (typeof v === "object") return (v as any)?.id ?? (v as any)?.value;
      return null;
    })();

    if (!docId || !planId) {
      sessionStorage.removeItem(CLICKED_SAVE_KEY);
      saveClickedRef.current = false;
      return;
    }

    if (sessionStorage.getItem(PREVENT_REDIRECT_KEY(String(docId)))) {
      sessionStorage.removeItem(CLICKED_SAVE_KEY);
      saveClickedRef.current = false;
      return;
    }

    // Still on the /create route — let Payload finish its navigation first
    if (pathname?.endsWith("/create") && docId) return;

    const isPaymentMissing = !paymentField?.value;
    if (!isPaymentMissing) {
      sessionStorage.removeItem(CLICKED_SAVE_KEY);
      saveClickedRef.current = false;
      return;
    }

    try {
      const res = await fetch(`/api/pricing-plans/${planId}?depth=0`);
      if (!res.ok) return;

      const planData = await res.json();
      if (planData?.price === 0) {
        sessionStorage.removeItem(CLICKED_SAVE_KEY);
        saveClickedRef.current = false;
        return;
      }

      const productName = (() => {
        const v = nameField?.value;
        if (typeof v === "string") return v;
        if (typeof v === "object" && v !== null) {
          const loc = v as Record<string, string>;
          return loc[currentLocale] || Object.values(loc)[0] || "";
        }
        return "";
      })();

      const params = new URLSearchParams({
        productId: String(docId),
        productName: String(productName),
        planId: String(planId),
      });

      redirectingRef.current = true;
      sessionStorage.setItem(PREVENT_REDIRECT_KEY(String(docId)), "true");

      // ── Fix 1: suppress "Leave site?" before navigation ──────────────────
      // 1. Tell Payload form is not modified
      const formAny = form as any;
      if (formAny && typeof formAny.dispatch === "function") {
        formAny.dispatch({ type: "SET_MODIFIED", modified: false });
      }
      
      // 2. Clear browser-level navigation blocks
      window.onbeforeunload = null;

      // 3. Add a temporary global blocker to capture and cancel any stray beforeunload events
      const stopPrompt = (e: BeforeUnloadEvent) => {
        e.stopImmediatePropagation();
      };
      window.addEventListener("beforeunload", stopPrompt, true);

      // Wait a bit (400ms) for React/Payload state to settle and the blocker to take effect
      await new Promise((resolve) => setTimeout(resolve, 400));

      const targetUrl = `/${currentLocale}/payment?${params.toString()}`;
      router.push(targetUrl);

      // Clean up the global blocker after a delay (by which time navigation should have started)
      setTimeout(() => {
        window.removeEventListener("beforeunload", stopPrompt, true);
      }, 2000);
    } catch (error) {
      console.error("[PaymentRedirect] Error during redirection check:", error);
      redirectingRef.current = false;
    }
  };

  if (!isMounted) return null;
  return null;
};

export default PaymentRedirect;
