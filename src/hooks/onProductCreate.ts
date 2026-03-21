import type { CollectionAfterChangeHook } from "payload";
import type { Product } from "../payload-types";

export const onProductCreate: CollectionAfterChangeHook<Product> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation === "create") {
    req.payload.logger.info(`[Products Hook] NEW PRODUCT CREATED: ${doc.id} - ${doc.name}`);

    // If pricing plan is free, set expiry date immediately
    const planId = typeof doc.pricingPlan === "string" ? doc.pricingPlan : doc.pricingPlan?.id;

    if (planId) {
      try {
        const plan = await req.payload.findByID({
          collection: "pricing-plans",
          id: planId,
          depth: 0,
        });

        if (plan && plan.price === 0) {
          const duration = parseInt(String(plan.durationDays)) || 0;
          if (duration > 0) {
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + duration);

            await req.payload.update({
              collection: "products",
              id: doc.id,
              data: {
                expiryDate: expiryDate.toISOString(),
              },
              req,
            });
            req.payload.logger.info(`[Products Hook] Set expiryDate for free plan: ${expiryDate.toISOString()}`);
          }
        }
      } catch (error) {
        req.payload.logger.error(`[Products Hook] Error setting expiry date: ${error}`);
      }
    }
  }

  return doc;
};
