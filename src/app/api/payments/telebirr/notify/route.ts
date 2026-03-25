import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export async function POST(req: NextRequest) {
  try {
    const payloadBody = await req.json();
    console.log("================Telebirr Notify payload============");
    console.log(payloadBody);

    // 1. Verify signature
    // TODO: Verify signature properly once public key or signing format for verification is confirmed
    // const isValid = verifySignature(payloadBody);
    // if (!isValid) {
    //   console.warn("Invalid Telebirr signature", { payloadBody });
    //   return NextResponse.json({ code: "FAIL", msg: "INVALID_SIGN" }, { status: 400 });
    // }

    // 2. Business validation
    if (payloadBody.result !== "SUCCESS") {
      console.warn("Payment failed or result not SUCCESS", payloadBody);
      return NextResponse.json({ code: "SUCCESS" }); // Still return success to acknowledge receipt
    }

    const { merch_order_id, prepay_id } = payloadBody.biz_content;

    // 3. Update order status in Payload CMS
    const payload = await getPayload({
      config: configPromise,
    });

    // Find the payment by transactionId
    const payments = await payload.find({
      collection: "payments",
      where: {
        transactionId: {
          equals: merch_order_id,
        },
      },
    });

    const payment = payments.docs[0];
    if (payment) {
      const paymentId = payment.id;
      
      await payload.update({
        collection: "payments",
        id: paymentId,
        data: {
          status: "success",
          paidAt: new Date().toISOString(),
        },
      });

      console.log("Payment successful and updated in CMS", { merch_order_id, prepay_id });
    } else {
      console.warn(`Payment record not found for merch_order_id: ${merch_order_id}`);
    }

    // 4. Acknowledge Telebirr
    return NextResponse.json({
      code: "SUCCESS",
      msg: "OK",
    });
  } catch (error: any) {
    console.error("Notify handler error", error);
    return NextResponse.json({ code: "FAIL" }, { status: 500 });
  }
}
