import type { CollectionAfterChangeHook } from "payload";
import type { Payment } from "../payload-types";

export const onPaymentUpdate: CollectionAfterChangeHook<Payment> = async ({
  doc,
  operation,
  req,
}) => {
  // When a payment is created or updated to 'success'
  if (doc.status === "success" && doc.product) {
    const productId = typeof doc.product === "string" ? doc.product : doc.product.id;
    
    req.payload.logger.info(`[Payment Hook] Payment successful for product: ${productId}. Linking and setting expiry...`);

    try {
      // Fetch product to get its pricing plan
      const product = await req.payload.findByID({
        collection: "products",
        id: productId,
        depth: 1, // Populate pricingPlan
      });

      if (product) {
        const plan = typeof product.pricingPlan === "object" ? product.pricingPlan : null;
        const updateData: any = {
          payment: doc.id,
        };

        if (plan) {
          const duration = parseInt(String(plan.durationDays)) || 0;
          if (duration > 0) {
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + duration);
            updateData.expiryDate = expiryDate.toISOString();
            req.payload.logger.info(`[Payment Hook] Calculated expiryDate: ${updateData.expiryDate}`);
          }
        }

        await req.payload.update({
          collection: "products",
          id: productId,
          data: updateData,
          req,
        });
        req.payload.logger.info(`[Payment Hook] Successfully updated product ${productId} with payment ${doc.id}`);
      }
    } catch (error) {
      req.payload.logger.error(`[Payment Hook] Failed to update product: ${error}`);
    }
  }

  return doc;
};
