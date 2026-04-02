"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Check, CreditCard } from "lucide-react";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

interface PaymentStatusViewProps {
  paymentStatus: "idle" | "checking" | "success" | "failed" | "pending";
  merchOrderId: string | null;
  productId: string;
  productName: string | null;
  planId: string | null;
  handleQueryStatus: (id: string) => Promise<void>;
  setPaymentStatus: (status: any) => void;
  router: AppRouterInstance;
  t: (key: string) => string;
}

export default function PaymentStatusView({
  paymentStatus,
  merchOrderId,
  productId,
  productName,
  planId,
  handleQueryStatus,
  setPaymentStatus,
  router,
  t,
}: PaymentStatusViewProps) {
  return (
    <div className="container max-w-2xl mx-auto py-20 px-4 text-center">
      <Card className="border-none shadow-2xl overflow-hidden">
        <CardHeader
          className={`${
            paymentStatus === "success"
              ? "bg-green-500"
              : paymentStatus === "failed"
              ? "bg-red-500"
              : "bg-primary"
          } text-white py-12`}
        >
          <div className="flex justify-center mb-4">
            {paymentStatus === "checking" ? (
              <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin" />
            ) : paymentStatus === "success" ? (
              <div className="bg-white/20 p-4 rounded-full">
                <Check className="w-12 h-12" />
              </div>
            ) : (
              <div className="bg-white/20 p-4 rounded-full">
                <CreditCard className="w-12 h-12" />
              </div>
            )}
          </div>
          <CardTitle className="text-3xl font-bold">
            {paymentStatus === "checking"
              ? t("checkingStatus") || "Checking Payment..."
              : paymentStatus === "success"
              ? t("paymentSuccess") || "Payment Successful"
              : paymentStatus === "failed"
              ? t("paymentFailed") || "Payment Failed"
              : t("paymentPending") || "Payment Pending"}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-10 pb-8 px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-muted-foreground">
              {paymentStatus === "success"
                ? t("successMessage") ||
                  "Your payment has been processed successfully. You can now access your product."
                : paymentStatus === "failed"
                ? t("failedMessage") ||
                  "We couldn't verify your payment. Please try again or contact support."
                : t("pendingMessage") ||
                  "We are waiting for confirmation from Telebirr. This may take a moment."}
            </p>
            {merchOrderId && (
              <p className="text-xs text-muted-foreground font-mono mt-4">
                Order ID: {merchOrderId}
              </p>
            )}
          </div>

          <Separator />

          <div className="flex flex-col gap-3">
            {paymentStatus === "success" ? (
              <Button
                size="lg"
                className="w-full font-bold h-12 text-lg"
                onClick={() =>
                  router.push(`/admin/collections/products/${productId}`)
                }
              >
                {t("continueToProduct") || "Continue to Product"}
              </Button>
            ) : (
              <>
                <Button
                  size="lg"
                  className="w-full font-bold h-12 text-lg"
                  onClick={() => handleQueryStatus(merchOrderId!)}
                  disabled={paymentStatus === "checking"}
                >
                  {t("refreshStatus") || "Refresh Status"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-12"
                  onClick={() => {
                    setPaymentStatus("idle");
                    // Clear merch_order_id from URL
                    router.push(
                      `/payment?productId=${productId}&productName=${productName}&planId=${planId}`,
                    );
                  }}
                >
                  {t("tryDifferentMethod") || "Try Again / Different Method"}
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
