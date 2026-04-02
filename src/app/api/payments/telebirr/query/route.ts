import { getPayload } from "payload";
import configPromise from "@payload-config";
import { applyFabricToken, queryOrder } from "@/lib/payments/telebirr";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { merchOrderId } = await req.json();

    if (!merchOrderId) {
      return NextResponse.json(
        { error: "merchOrderId is required" },
        { status: 400 },
      );
    }

    const payload = await getPayload({
      config: configPromise,
    });

    const tokenResult = await applyFabricToken();
    const fabricToken = tokenResult.token;

    if (!fabricToken) {
      return NextResponse.json(
        { error: "Failed to get Telebirr token" },
        { status: 500 },
      );
    }

    const result = await queryOrder(merchOrderId, fabricToken);

    if (result.result !== "SUCCESS") {
      return NextResponse.json(
        { error: "Query failed", details: result.msg },
        { status: 400 },
      );
    }

    const bizContent = result.biz_content;
    const { order_status, payment_order_id, trans_id, transactionNo, trade_status } = bizContent;
    const finalTransId = trans_id || transactionNo;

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
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const payment = paymentRecords.docs[0];
    if (!payment) {
      return NextResponse.json({ error: "Order documentation not found" }, { status: 404 });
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
        paymentOrderId: payment_order_id,
        transId: finalTransId,
        tradeStatus: trade_status || order_status,
        rawResponse: result as any,
      },
    });

    return NextResponse.json({
      status: newStatus,
      merchOrderId,
      paymentOrderId: payment_order_id,
    });
  } catch (error: any) {
    console.error("Query Order API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
