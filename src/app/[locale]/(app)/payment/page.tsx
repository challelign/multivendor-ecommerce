"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Check,
  CreditCard,
  Wallet,
  Smartphone,
  ShieldCheck,
} from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

interface PlanDetails {
  name: string;
  price: number;
  currency: string;
  durationDays: string;
}

function PaymentSkeleton() {
  return (
    <div className="container max-w-4xl mx-auto py-12 px-4 animate-pulse">
      <div className="text-center mb-10 space-y-3">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-5 w-96 mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-sm bg-muted/30">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Skeleton className="h-4 w-32" />
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-20 w-full rounded-xl" />
                  ))}
                </div>
              </div>
              <Skeleton className="h-12 w-full mt-4" />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader className="bg-primary/5 rounded-t-xl">
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-full" />
                </div>
              ))}
              <div className="pt-4 border-t">
                <div className="flex justify-between items-end">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-10 w-32" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const t = useTranslations("PaymentPage");
  const commonT = useTranslations("Common");

  const productId = searchParams.get("productId");
  const productName = searchParams.get("productName");
  const planId = searchParams.get("planId");

  const [plan, setPlan] = useState<PlanDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState<string>("telebirr");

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
        <p className="text-muted-foreground text-lg">{t("description")}</p>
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
                      <div className={`p-2 rounded-lg mr-4 ${method.color}`}>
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
              </div>

              <Button
                className="w-full h-12 text-lg font-bold mt-4 shadow-lg shadow-primary/20"
                size="lg"
              >
                {t("payNow")}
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
