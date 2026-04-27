import type { CollectionAfterChangeHook } from "payload";
import type { Payment } from "../payload-types";
import { activateListingAfterPayment } from "@/services/payment/activateListingAfterPayment";
export const onPaymentUpdate: CollectionAfterChangeHook<Payment> = async ({
  doc,
  previousDoc,
  req,
}) => {
  // ✅ Only trigger logic when status transitions TO success
  const wasSuccess = previousDoc?.status === "success";
  const isSuccess = doc.status === "success";

  if (!isSuccess || wasSuccess) {
    return doc;
  }

  if (!doc.product) return doc;

  const productId =
    typeof doc.product === "string" ? doc.product : doc.product.id;

  // Delegate to service for robustness
  await activateListingAfterPayment({
    productId,
    paymentId: doc.id,
    req,
  });

  return doc;
};
