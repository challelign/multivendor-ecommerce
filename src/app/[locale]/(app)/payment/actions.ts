"use server";

import { getPayload } from "payload";
import configPromise from "@payload-config";
import { headers as getHeaders } from "next/headers";
import {
  applyFabricToken,
  requestCreateOrder,
  createCheckoutUrl,
  createMerchantOrderId,
} from "@/lib/payments/telebirr";

export async function createTelebirrOrderAction({
  title,
  amount,
  productId,
}: {
  title: string;
  amount: number;
  productId: string;
}) {
  try {
    let order_request_id = productId as string;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return { error: "Invalid title" };
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      return { error: "Invalid amount" };
    }

    if (!productId) {
      return { error: "Product ID is required" };
    }

    // Initialize payload
    const payload = await getPayload({
      config: configPromise,
    });

    // Authenticate user
    const headers = await getHeaders();
    const { user } = await payload.auth({ headers });

    if (!user) {
      return { error: "Unauthorized. Please log in to proceed." };
    }

    // Step 1: Apply fabric token
    const applyFabricTokenResult = await applyFabricToken();
    const fabricToken = applyFabricTokenResult.token;

    if (!fabricToken) {
      return { error: "Failed to get Telebirr token" };
    }

    // Step 2: Request order creation from Telebirr
    // const merch_order_id = productId || createMerchantOrderId();
    const merch_order_id = createMerchantOrderId();

    // Sanitize title to remove Telebirr restricted characters
    // like "Product Name - Plan Name"
    const sanitizedTitle = title
      .replace(/[~`!#$%^*()\-+=|/<>?;:"\[\]{}\\&]/g, " ")
      .substring(0, 255);

    const createOrderResult = await requestCreateOrder(
      fabricToken,
      sanitizedTitle,
      amount,
      merch_order_id,
    );

    if (!createOrderResult || !createOrderResult.biz_content?.prepay_id) {
      console.error("Failed to create order with Telebirr:", createOrderResult);
      return { error: "Failed to create order with Telebirr" };
    }

    const prepayId = createOrderResult.biz_content.prepay_id;
    const returnedMerchOrderId =
      createOrderResult.biz_content.merch_order_id || merch_order_id;

    // Generate checkout URL
    const checkOutUrl = createCheckoutUrl(prepayId);

    const raw_request = {
      title: sanitizedTitle,
      amount,
      productId: order_request_id || productId,
      merch_order_id,
    };

    await payload.create({
      collection: "payments",
      data: {
        merchOrderId: merch_order_id,
        orderRequestId: order_request_id,
        prepayId,
        checkoutUrl: checkOutUrl,
        rawRequest: raw_request as any,
        rawResponse: createOrderResult as any,

        amount: Number(amount),
        product: order_request_id || productId,
        user: user.id,
        status: "initiated",
        paymentMethod: "telebirr",
        transactionId: returnedMerchOrderId, //merch_order_id
        currency: "ETB",
      },
    });

    // Return URL to frontend
    return { checkOutUrl };
  } catch (error: any) {
    console.log("[Create Order Action]", error);
    console.error(
      "Error creating Telebirr order via Server Action:",
      error.message || error,
    );
    return { error: "Internal Server Error" };
  }
}
