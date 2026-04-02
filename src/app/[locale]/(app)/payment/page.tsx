"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Smartphone, CreditCard } from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

import PaymentSkeleton from "./_components/PaymentSkeleton";
import PaymentStatusView from "./_components/PaymentStatusView";
import PaymentSelectionView from "./_components/PaymentSelectionView";
import { createTelebirrOrderAction, queryTelebirrOrderAction } from "./actions";

interface PlanDetails {
  name: string;
  price: number;
  currency: string;
  durationDays: string;
}

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations("PaymentPage");
  const commonT = useTranslations("Common");

  const productId = searchParams.get("productId") || "";
  const productName = searchParams.get("productName");
  const planId = searchParams.get("planId");

  // FIXED: Telebirr redirects with merch_order_id
  const merchOrderIdFromUrl =
    searchParams.get("merch_order_id") || searchParams.get("merchOrderId");

  const [plan, setPlan] = useState<PlanDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState<string>("telebirr");

  const trpc = useTRPC();
  const { data: session } = useQuery(trpc.auth.session.queryOptions());
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "checking" | "success" | "failed" | "pending"
  >("idle");
  const [queryResult, setQueryResult] = useState<any>(null);

  useEffect(() => {
    if (!planId) {
      setLoading(false);
      return;
    }

    const fetchPlan = async () => {
      try {
        const res = await fetch(`/api/pricing-plans/${planId}`);
        if (res.ok) {
          const data = await res.json();
          setPlan(data);
        }
      } catch (error) {
        console.error("Error fetching plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [planId]);

  // Handle automatic query if merchOrderId is in the URL
  useEffect(() => {
    if (merchOrderIdFromUrl && paymentStatus === "idle") {
      handleQueryStatus(merchOrderIdFromUrl);
    }
  }, [merchOrderIdFromUrl, paymentStatus]);

  const handleQueryStatus = async (merchOrderIdFromUrl: string) => {
    setPaymentStatus("checking");
    try {
      const result = await queryTelebirrOrderAction(merchOrderIdFromUrl);
      if (result.error) {
        toast.error(result.error);
        setPaymentStatus("failed");
      } else {
        setPaymentStatus(result.status as any);
        setQueryResult(result.bizContent);
        if (result.status === "success") {
          toast.success(t("paymentSuccess") || "Payment Successful!");
        }
      }
    } catch (error) {
      console.error("Query Error:", error);
      setPaymentStatus("failed");
    }
  };

  const handlePayment = async () => {
    if (!session?.user) {
      toast.error(t("pleaseLogin") || "Please login to proceed with payment");
      router.push("/sign-in");
      return;
    }

    if (!productId || typeof productId !== "string") {
      toast.error("Invalid product ID");
      return;
    }

    if (selectedMethod === "telebirr") {
      setIsProcessing(true);
      try {
        const response = await createTelebirrOrderAction({
          title: `${productName || "Product"} - ${plan?.name || "Plan"}`,
          amount: plan?.price || 0,
          productId: productId,
        });

        if (response.checkOutUrl) {
          window.location.href = response.checkOutUrl;
        } else {
          toast.error(
            response.error ||
              t("paymentFailed") ||
              "Failed to initiate Telebirr payment",
          );
        }
      } catch (error) {
        console.error("Payment Error:", error);
        toast.error(
          t("paymentError") || "An error occurred during payment processing",
        );
      } finally {
        setIsProcessing(false);
      }
    } else {
      toast.info(
        t("methodNotImplemented") ||
          "This payment method is not yet implemented",
      );
    }
  };

  const paymentMethods = [
    {
      id: "telebirr",
      name: "Telebirr",
      icon: <Smartphone className="w-5 h-5" />,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      id: "mpesa",
      name: "M-Pesa",
      icon: <Smartphone className="w-5 h-5" />,
      color: "bg-green-50 text-green-600 border-green-200",
    },
    {
      id: "chapa",
      name: "Chapa (Bank/Card)",
      icon: <CreditCard className="w-5 h-5" />,
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
  ];

  if (loading) {
    return <PaymentSkeleton />;
  }

  if (paymentStatus !== "idle") {
    return (
      <PaymentStatusView
        paymentStatus={paymentStatus}
        merchOrderId={merchOrderIdFromUrl}
        productId={productId}
        productName={productName}
        planId={planId}
        handleQueryStatus={handleQueryStatus}
        setPaymentStatus={setPaymentStatus}
        router={router}
        t={t}
      />
    );
  }

  return (
    <PaymentSelectionView
      plan={plan}
      productName={productName}
      productId={productId}
      selectedMethod={selectedMethod}
      setSelectedMethod={setSelectedMethod}
      paymentMethods={paymentMethods}
      isProcessing={isProcessing}
      handlePayment={handlePayment}
      router={router}
      t={t}
      commonT={commonT}
    />
  );
}
