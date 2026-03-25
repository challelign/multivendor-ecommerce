"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, CreditCard, Smartphone, ShieldCheck } from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

import PaymentSkeleton from "./_components/PaymentSkeleton";
import { createTelebirrOrderAction } from "./actions";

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

  const [plan, setPlan] = useState<PlanDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState<string>("telebirr");

  const trpc = useTRPC();
  const { data: session } = useQuery(trpc.auth.session.queryOptions());
  const [isProcessing, setIsProcessing] = useState(false);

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

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight mb-3">{t("title")}</h1>
        <p className="text-muted-foreground text-lg mb-6">{t("description")}</p>

        {productId && (
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              router.push(`/admin/collections/products/${productId}`)
            }
            className="rounded-full shadow-sm hover:bg-muted"
          >
            ← {t("goBackToProduct") || "Go Back to Product"}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-sm bg-muted/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                {t("securePayment")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {plan?.price === 0 ? (
                  <div className="p-6 bg-green-50 border-2 border-green-100 rounded-2xl flex flex-col items-center text-center gap-4 animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-green-900">
                        {commonT("free")} {t("plan")}
                      </h3>
                      <p className="text-sm text-green-700 leading-relaxed max-w-[280px] mx-auto">
                        {t("freePlanNoPayment")}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm font-medium">{t("method")}</p>
                    <div className="grid grid-cols-1 gap-3">
                      {paymentMethods.map((method) => (
                        <div
                          key={method.id}
                          onClick={() => setSelectedMethod(method.id)}
                          className={`
                            relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all
                            ${
                              selectedMethod === method.id
                                ? "border-primary bg-primary/5 shadow-md"
                                : "border-border hover:border-muted-foreground/30 hover:bg-background"
                            }
                          `}
                        >
                          <div
                            className={`p-2 rounded-lg mr-4 ${method.color}`}
                          >
                            {method.icon}
                          </div>
                          <div className="flex-1">
                            <span className="font-semibold block">
                              {method.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              Faster & Secure
                            </span>
                          </div>
                          {selectedMethod === method.id && (
                            <div className="bg-primary text-primary-foreground rounded-full p-1">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <Button
                className={`w-full h-12 text-lg font-bold mt-4 shadow-lg ${
                  plan?.price === 0
                    ? "bg-green-600 hover:bg-green-600 cursor-default"
                    : "shadow-primary/20"
                }`}
                size="lg"
                onClick={handlePayment}
                disabled={plan?.price === 0 || isProcessing}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    {t("processing") || "Processing..."}
                  </div>
                ) : plan?.price === 0 ? (
                  commonT("free")
                ) : (
                  t("payNow")
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader className="bg-primary/5 rounded-t-xl">
              <CardTitle className="text-xl">{t("orderSummary")}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t("product")}
                </p>
                <p className="font-medium text-lg leading-tight">
                  {productName || "Product Name"}
                </p>
                <p className="text-xs text-muted-foreground">ID: {productId}</p>
              </div>

              <Separator />

              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t("plan")}
                </p>
                <div className="flex justify-between items-center">
                  <p className="font-medium">{plan?.name || "N/A"}</p>
                  <Badge variant="outline">{plan?.durationDays} Days</Badge>
                </div>
              </div>

              <Separator />

              <div className="pt-2">
                <div className="flex justify-between items-end mb-1">
                  <p className="text-sm font-semibold">{t("amount")}</p>
                  <p className="text-3xl font-black text-primary">
                    {plan?.price === 0
                      ? "FREE"
                      : `${plan?.price.toLocaleString()} ${plan?.currency || "ETB"}`}
                  </p>
                </div>
                <p className="text-[10px] text-right text-muted-foreground italic">
                  Inclusive of all taxes
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="p-4 bg-muted/30 rounded-xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your payment information is processed securely. We do not store
              your credit card or wallet details on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
