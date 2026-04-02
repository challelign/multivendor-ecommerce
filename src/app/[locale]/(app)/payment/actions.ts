"use server";

import { getPayload } from "payload";
import configPromise from "@payload-config";
import { headers as getHeaders } from "next/headers";
import {
  applyFabricToken,
  requestCreateOrder,
  createCheckoutUrl,
  createMerchantOrderId,
  queryOrder,
  requestCreateMandateOrder,
} from "@/lib/payments/telebirr";

// To create Order action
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
    console.log("Checkout URL:", checkOutUrl);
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
//  To query Order action
// The Query Order interface can be used to query a payment in the event of an unsuccessful payment notification.

export async function queryTelebirrOrderAction(merchOrderId: string) {
  try {
    if (!merchOrderId) {
      return { error: "merchOrderId is required" };
    }

    const payload = await getPayload({
      config: configPromise,
    });

    const headers = await getHeaders();
    const { user } = await payload.auth({ headers });

    if (!user) {
      return { error: "Unauthorized" };
    }

    const tokenResult = await applyFabricToken();
    const fabricToken = tokenResult.token;

    if (!fabricToken) {
      return { error: "Failed to get Telebirr token" };
    }

    const result = await queryOrder(merchOrderId, fabricToken);

    if (result.result !== "SUCCESS") {
      return { error: "Query failed", details: result.msg };
    }

    const bizContent = result.biz_content;

    const {
      order_status,
      payment_order_id,
      trans_id,
      trade_status,
      merch_order_id,
    } = bizContent;

    // Find and update the payment record
    const paymentRecords = await payload.find({
      collection: "payments",
      where: {
        merchOrderId: {
          equals: merchOrderId,
        },
      },
    });

    if (paymentRecords.docs.length === 0) {
      return { error: "Order not found in database" };
    }

    const payment = paymentRecords.docs[0];
    if (!payment) {
      return { error: "Order documentation not found" };
    }
    let newStatus: any = payment.status || "initiated";

    // Standardized status mapping
    switch (order_status) {
      case "PAY_SUCCESS":
        newStatus = "success";
        break;
      case "PAY_FAILED":
      case "ORDER_CLOSED":
        newStatus = "failed";
        break;
      case "WAIT_PAY":
      case "PAYING":
        newStatus = "pending";
        break;
    }

    await payload.update({
      collection: "payments",
      id: payment.id,
      data: {
        status: newStatus,
        merchOrderId: merch_order_id,
        paymentOrderId: payment_order_id,
        transId: trans_id,
        tradeStatus: trade_status || order_status,
        rawResponse: result as any, // Update with latest query response
      },
    });

    return {
      status: newStatus,
      bizContent,
    };
  } catch (error: any) {
    console.error("Query Order Action Error:", error);
    return { error: "Internal Server Error" };
  }
}

// export async function createMandateOrderAction({
//   title,
//   amount,
//   productId,
//   contractNo,
// }: {
//   title: string;
//   amount: number;
//   productId: string;
//   contractNo: string;
// }) {
//   try {
//     if (!title || !amount || !productId || !contractNo) {
//       return { error: "Missing required parameters" };
//     }

//     const payload = await getPayload({
//       config: configPromise,
//     });

//     const headers = await getHeaders();
//     const { user } = await payload.auth({ headers });

//     if (!user) {
//       return { error: "Unauthorized" };
//     }

//     const applyFabricTokenResult = await applyFabricToken();
//     const fabricToken = applyFabricTokenResult.token;

//     if (!fabricToken) {
//       return { error: "Failed to get Telebirr token" };
//     }

//     const merchOrderId = createMerchantOrderId();
//     const sanitizedTitle = title
//       .replace(/[~`!#$%^*()\-+=|/<>?;:"\[\]{}\\&]/g, " ")
//       .substring(0, 255);

//     const result = await requestCreateMandateOrder(
//       fabricToken,
//       sanitizedTitle,
//       amount,
//       contractNo,
//       merchOrderId,
//     );

//     if (!result || !result.biz_content?.prepay_id) {
//       console.error("Failed to create mandate order:", result);
//       return { error: "Failed to create mandate order" };
//     }

//     const prepayId = result.biz_content.prepay_id;
//     const checkoutUrl = createCheckoutUrl(prepayId);

//     // Create payment log in Payload
//     await payload.create({
//       collection: "payments",
//       data: {
//         merchOrderId: merchOrderId,
//         orderRequestId: productId,
//         prepayId,
//         checkoutUrl,
//         rawRequest: {
//           title: sanitizedTitle,
//           amount,
//           productId,
//           contractNo,
//         } as any,
//         rawResponse: result as any,
//         amount: Number(amount),
//         product: productId,
//         user: user.id,
//         status: "initiated",
//         paymentMethod: "telebirr",
//         transactionId: result.biz_content.merch_order_id || merchOrderId,
//         currency: "ETB",
//       },
//     });

//     return { checkoutUrl };
//   } catch (error: any) {
//     console.error("Mandate Order Action Error:", error);
//     return { error: "Internal Server Error" };
//   }
// }
