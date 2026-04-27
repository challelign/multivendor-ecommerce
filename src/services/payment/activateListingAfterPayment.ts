import type { PayloadRequest } from "payload";

type Args = {
  productId: string;
  paymentId: string;
  req: PayloadRequest;
};

export const activateListingAfterPayment = async ({
  productId,
  paymentId,
  req,
}: Args) => {
  const { payload } = req;

  try {
    const product = await payload.findByID({
      collection: "products",
      id: productId,
      depth: 1,
    });

    if (!product) return;

    // ✅ Prevent duplicate processing
    if (product.payment === paymentId) {
      payload.logger.info(`[Payment Service] Already processed → ${productId}`);
      return;
    }

    const updateData: any = {
      payment: paymentId,
      status: "active", // 🔥 activate product
    };

    const plan =
      typeof product.pricingPlan === "object" ? product.pricingPlan : null;

    if (plan) {
      const duration = Number(plan.durationDays) || 0;

      if (duration > 0) {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + duration);

        updateData.expiryDate = expiryDate.toISOString();

        payload.logger.info(
          `[Payment Service] Expiry set → ${updateData.expiryDate}`,
        );
      }
    }

    await payload.update({
      collection: "products",
      id: productId,
      data: updateData,
      overrideAccess: true,
      context: {
        disableHooks: true, // 🔥 prevent recursion
      },
    });

    payload.logger.info(`[Payment Service] Product updated → ${productId}`);
  } catch (error: any) {
    payload.logger.error(`[Payment Service] Failed: ${error.message}`);
  }
};
