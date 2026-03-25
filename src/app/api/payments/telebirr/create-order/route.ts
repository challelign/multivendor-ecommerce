import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { headers as getHeaders } from "next/headers";
import {
  applyFabricToken,
  requestCreateOrder,
  createCheckoutUrl,
  createMerchantOrderId,
} from "@/lib/payments/telebirr";

export async function POST(req: NextRequest) {
  try {
    // Initialize payload
    const payload = await getPayload({
      config: configPromise,
    });

    // Authenticate user
    const headers = await getHeaders();
    const { user } = await payload.auth({ headers });

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized. Please log in to proceed." },
        { status: 401 },
      );
    }

    const body = await req.json();
    const { title, amount, productId, transactionId } = body;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return NextResponse.json({ message: "Invalid title" }, { status: 400 });
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      return NextResponse.json({ message: "Invalid amount" }, { status: 400 });
    }

    if (!productId) {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 },
      );
    }

    // Step 1: Apply fabric token
    const applyFabricTokenResult = await applyFabricToken();
    const fabricToken = applyFabricTokenResult.token;

    if (!fabricToken) {
      return NextResponse.json(
        { error: "Failed to get Telebirr token" },
        { status: 500 },
      );
    }

    // Step 2: Request order creation from Telebirr
    const merch_order_id = transactionId || createMerchantOrderId();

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
      return NextResponse.json(
        { message: "Failed to create order with Telebirr" },
        { status: 500 },
      );
    }

    const prepayId = createOrderResult.biz_content.prepay_id;
    const returnedMerchOrderId =
      createOrderResult.biz_content.merch_order_id || merch_order_id;

    // Generate checkout URL
    const checkOutUrl = createCheckoutUrl(prepayId);

    // Create Payment in Payload CMS
    await payload.create({
      collection: "payments",
      data: {
        amount: Number(amount),
        product: productId,
        user: user.id,
        status: "pending",
        paymentMethod: "telebirr",
        transactionId: returnedMerchOrderId,
        currency: "ETB",
      },
    });

    // Return URL to frontend
    return NextResponse.json({
      checkOutUrl,
    });
  } catch (error: any) {
    console.log("[Create Order]", error);
    console.error("Error creating Telebirr order:", error.message || error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
