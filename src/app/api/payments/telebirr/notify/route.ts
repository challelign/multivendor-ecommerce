import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { verifySignature } from "@/lib/payments/telebirr";
import { confirmReservation } from "@/lib/payments/reservation";

export async function POST(req: NextRequest) {
  try {
    const payloadBody = await req.json();
    console.log("================Telebirr Notify payload============");
    console.log(JSON.stringify(payloadBody, null, 2));

    // 1. Verify signature
    const isValid = verifySignature(payloadBody);
    if (!isValid) {
      console.warn("Invalid Telebirr signature", { payloadBody });
      return NextResponse.json(
        { code: "FAIL", msg: "INVALID_SIGN" },
        { status: 400 },
      );
    }

    // Support both flattened and nested (biz_content) structures
    const data = payloadBody.biz_content || payloadBody;
    const {
      merch_order_id,
      payment_order_id,
      trans_id,
      trade_status,
      transactionNo, // Sometimes used instead of trans_id
    } = data;

    const finalTransId = trans_id || transactionNo;

    // 2. Business validation
    // Some versions use 'result', others don't in the callback.
    if (
      payloadBody.result &&
      payloadBody.result !== "SUCCESS" &&
      !trade_status
    ) {
      console.warn("Payment failed or result not SUCCESS", payloadBody);
      return NextResponse.json({ code: "0", msg: "OK" }); // Acknowledge receipt anyway
    }

    // 3. Update order status in Payload CMS
    const payload = await getPayload({
      config: configPromise,
    });

    // Duplicate detection: Check if this transaction ID has already been recorded for this merchOrderId
    if (finalTransId) {
      const existingNotifications = await payload.find({
        collection: "payments",
        where: {
          merchOrderId: { equals: merch_order_id },
          transId: { equals: finalTransId },
        },
      });

      if (existingNotifications.docs.length > 0) {
        console.log(
          `[Notify] Duplicate notification received for merch_order_id: ${merch_order_id}, trans_id: ${finalTransId}`,
        );
        return NextResponse.json({ code: "0", msg: "OK" });
      }
    }

    // Find the payment by merchOrderId
    const payments = await payload.find({
      collection: "payments",
      where: {
        merchOrderId: {
          equals: merch_order_id,
        },
      },
    });

    const payment = payments.docs[0];
    if (payment) {
      // Map statuses: Completed (callback), PAY_SUCCESS (query/callback)
      const isSuccess =
        trade_status === "Completed" || trade_status === "PAY_SUCCESS";
      const newStatus: any = isSuccess
        ? "success"
        : trade_status === "Failure"
          ? "failed"
          : payment.status;

      await payload.update({
        collection: "payments",
        id: payment.id,
        data: {
          status: newStatus,
          paymentOrderId: payment_order_id,
          transId: finalTransId,
          tradeStatus: trade_status,
          paidAt: isSuccess ? new Date().toISOString() : undefined,
          rawResponse: payloadBody as any,
        },
      });

      console.log(`[Notify] Payment ${newStatus} and updated in CMS`, {
        merch_order_id,
        trans_id: finalTransId,
      });

      // 4. Handle external reservation confirmation (if successful)
      if (isSuccess && payment.orderRequestId) {
        // Fire and forget
        confirmReservation({
          reservationId: payment.orderRequestId as string,
          paymentRef: finalTransId || merch_order_id,
        });
      }
    } else {
      console.warn(
        `Payment record not found for merch_order_id: ${merch_order_id}`,
      );
    }

    // 5. Acknowledge Telebirr with standard success code
    return NextResponse.json({
      code: "0",
      msg: "success",
    });
  } catch (error: any) {
    console.error("Notify handler error", error);
    return NextResponse.json({ code: "FAIL" }, { status: 500 });
  }
}
