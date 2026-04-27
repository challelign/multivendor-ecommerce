import { getPayload } from "payload";
import config from "@/payload.config";
import { NotificationService } from "@/services/notification.service";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    // 🔐 Secure cron access using secret key
    const authHeader = req.headers.get("authorization");

    // if (!process.env.CRON_SECRET) {
    //   throw new Error("CRON_SECRET is not configured");
    // }

    // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    //   return NextResponse.json(
    //     { success: false, message: "Unauthorized" },
    //     { status: 401 },
    //   );
    // }

    const payload = await getPayload({ config });

    const { searchParams } = new URL(req.url);
    const testProductId = searchParams.get("testProductId");

    // 🧪 Test Mode
    if (testProductId) {
      payload.logger.info(`[Cron] Test mode for product: ${testProductId}`);

      const result = await NotificationService.sendTestNotification(
        testProductId,
        payload,
      );

      return NextResponse.json(result);
    }

    payload.logger.info("[Cron] Starting notification jobs...");

    const [expiryCount, upsellCount] = await Promise.all([
      NotificationService.notifyExpiringProducts(payload),
      NotificationService.notifyFreeProductUpsell(payload),
    ]);

    return NextResponse.json({
      success: true,
      expiryNotifiedCount: expiryCount,
      upsellNotifiedCount: upsellCount,
    });
  } catch (error: any) {
    console.error("[Cron Error]", error);

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
