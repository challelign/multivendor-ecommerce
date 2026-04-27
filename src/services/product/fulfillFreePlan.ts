import type { PayloadRequest } from "payload";
import type { Product } from "@/payload-types";

/**
 * Automatically sets the expiry date for products using a FREE pricing plan.
 * Triggered on product creation.
 */
export const fulfillFreePlan = async (doc: Product, req: PayloadRequest) => {
  const { payload } = req;

  /**
   * 
   * 
   ⚡ Bonus Improvement Ideas
Paid plan → set "featured" status
if (plan.price > 0) {
  data.isFeatured = true;
}

   */
  try {
    const planId =
      typeof doc.pricingPlan === "string"
        ? doc.pricingPlan
        : doc.pricingPlan?.id;

    if (!planId) return;

    const plan = await payload.findByID({
      collection: "pricing-plans",
      id: planId,
      depth: 0,
    });

    if (!plan) return;

    // ✅ Only handle FREE plans (price === 0)
    if (plan.price !== 0) return;

    const duration = Number(plan.durationDays) || 0;
    if (duration <= 0) return;

    // ✅ Prevent duplicate update (protection)
    if (doc.expiryDate) return;

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + duration);

    // ✅ IMPORTANT: disable hooks to prevent recursion since we are in an afterChange hook
    await payload.update({
      collection: "products",
      id: doc.id,
      data: {
        expiryDate: expiryDate.toISOString(),
      },
      overrideAccess: true,
      context: {
        disableHooks: true, // 🔥 Prevent infinite loops
      },
    });

    payload.logger.info(
      `[Product Service] Free plan fulfilled for ${doc.id} → Expiry: ${expiryDate.toISOString()}`,
    );
  } catch (error: any) {
    payload.logger.error(
      `[Product Service] Failed to fulfill free plan: ${error.message}`,
    );
  }
};
