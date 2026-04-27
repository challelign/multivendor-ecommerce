import { getPayload } from "payload";
import config from "@/payload.config";
import { NotificationService } from "@/services/notification.service";
import { NextResponse } from "next/server";
import { headers as getHeaders } from "next/headers";

/**
 * API route to trigger the expiry notification service.
 * This should be called by an external cron job (e.g. daily at 10 AM).
 */
export async function GET(req: Request) {
  try {
    // Initialize payload

    // Basic auth check for cron (can be improved with an API key)
    // const authHeader = req.headers.get("Authorization");
    // if (
    //   process.env.CRON_SECRET &&
    //   authHeader !== `Bearer ${process.env.CRON_SECRET}`
    // ) {
    //   return new NextResponse("Unauthorized", { status: 401 });
    // }

    const payload = await getPayload({ config });
    // Authenticate user
    const headers = await getHeaders();
    const { user } = await payload.auth({ headers });

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized. Please log in to proceed." },
        { status: 401 },
      );
    }

    // --- TEST MODE ---
    const { searchParams } = new URL(req.url);
    const testProductId = searchParams.get("testProductId");
    if (testProductId) {
      payload.logger.info(`[Cron] Running test for product: ${testProductId}`);
      const testResult = await NotificationService.sendTestNotification(
        testProductId,
        payload,
      );
      return NextResponse.json(testResult);
    }
    // -----------------

    payload.logger.info("[Cron] Starting expiry notification task...");
    const notifiedCount =
      await NotificationService.notifyExpiringProducts(payload);

    payload.logger.info("[Cron] Starting free product upsell task...");
    const upsellCount =
      await NotificationService.notifyFreeProductUpsell(payload);

    return NextResponse.json({
      success: true,
      expiryNotifiedCount: notifiedCount,
      upsellNotifiedCount: upsellCount,
      message: `Processed notifications: ${notifiedCount} expiry warnings, ${upsellCount} upsells.`,
    });
  } catch (error: any) {
    console.error("[Cron Error]", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
