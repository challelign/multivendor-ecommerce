import { Payload } from "payload";
import { Product } from "@/payload-types";
import { addHours } from "date-fns";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://hulubedej.com";

export class NotificationService {
  // ─────────────────────────────────────────────
  // 🔁 Shared helpers
  // ─────────────────────────────────────────────

  /** Extract a tenant ID regardless of whether the field is populated or a raw string. */
  private static resolveTenantId(
    product: Product,
  ): string | undefined {
    const t = product.tenant;
    if (!t) return undefined;
    return typeof t === "object" ? t.id : t;
  }

  /**
   * Get deduplicated emails for a tenant.
   * Accepts an optional cache map so callers in a loop can avoid redundant DB queries
   * when many products belong to the same tenant.
   */
  private static async getTenantEmails(
    payload: Payload,
    tenantId: string,
    cache?: Map<string, string[]>,
  ): Promise<string[]> {
    if (cache?.has(tenantId)) return cache.get(tenantId)!;

    const users = await payload.find({
      collection: "users",
      where: { "tenants.tenant": { equals: tenantId } },
      depth: 0,
      limit: 100,
    });

    const emails = [
      ...new Set(users.docs.map((u) => u.email).filter(Boolean)),
    ];

    cache?.set(tenantId, emails);
    return emails;
  }

  // ─────────────────────────────────────────────
  // ⏰ EXPIRY NOTIFICATIONS
  // ─────────────────────────────────────────────

  /**
   * Notifies tenants about products expiring within the next 48 hours.
   * Products that have already been notified (expiryEmailSent === true) are skipped.
   */
  static async notifyExpiringProducts(payload: Payload) {
    const now = new Date();
    const targetEnd = addHours(now, 48);

    payload.logger.info(
      `[Expiry] Checking products expiring between ${now.toISOString()} and ${targetEnd.toISOString()}`,
    );

    // ✅ Use `and` to apply two conditions on the same field — Payload CMS
    // doesn't support sibling operators on a single field object.
    const { docs } = await payload.find({
      collection: "products",
      where: {
        and: [
          { expiryDate: { greater_than_equal: now.toISOString() } },
          { expiryDate: { less_than_equal: targetEnd.toISOString() } },
          { expiryEmailSent: { not_equals: true } },
        ],
      },
      limit: 200,
      depth: 0,
    });

    payload.logger.info(`[Expiry] Found ${docs.length} products to notify.`);

    if (!docs.length) return 0;

    let count = 0;
    const emailCache = new Map<string, string[]>();

    for (const product of docs) {
      try {
        const tenantId = this.resolveTenantId(product);
        if (!tenantId) continue;

        const emails = await this.getTenantEmails(
          payload,
          tenantId,
          emailCache,
        );
        if (!emails.length) continue;

        const productName = product.name || "Your Product";

        await payload.sendEmail({
          to: emails,
          subject: `⏳ Listing Expiry Warning: ${productName}`,
          html: this.expiryTemplate(product),
        });

        // Mark so we don't re-send on the next cron run
        await payload.update({
          collection: "products",
          id: product.id,
          data: { expiryEmailSent: true } as Record<string, unknown>,
        });

        count++;
        payload.logger.info(
          `[Expiry] Notified ${emails.length} user(s) for product ${product.id}`,
        );
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        payload.logger.error(`[Expiry] Product ${product.id}: ${message}`);
      }
    }

    return count;
  }

  // ─────────────────────────────────────────────
  // 💰 UPSELL NOTIFICATIONS
  // ─────────────────────────────────────────────

  /**
   * Sends an upgrade prompt to tenants whose free-plan products have been live
   * for more than 24 hours and haven't received an upsell email yet.
   */
  static async notifyFreeProductUpsell(payload: Payload) {
    const now = new Date();
    const cutoff = addHours(now, -24);

    payload.logger.info(
      `[Upsell] Checking free products created before ${cutoff.toISOString()}`,
    );

    const { docs } = await payload.find({
      collection: "products",
      where: {
        and: [
          { "pricingPlan.price": { equals: 0 } },
          { upsellEmailSent: { not_equals: true } },
          { createdAt: { less_than: cutoff.toISOString() } },
        ],
      },
      limit: 200,
      depth: 0,
    });

    payload.logger.info(`[Upsell] Found ${docs.length} products to upsell.`);

    if (!docs.length) return 0;

    let count = 0;
    const emailCache = new Map<string, string[]>();

    for (const product of docs) {
      try {
        const tenantId = this.resolveTenantId(product);
        if (!tenantId) continue;

        const emails = await this.getTenantEmails(
          payload,
          tenantId,
          emailCache,
        );
        if (!emails.length) continue;

        await payload.sendEmail({
          to: emails,
          subject: `🚀 Boost Your Listing: ${product.name || "Your Product"}`,
          html: this.upsellTemplate(product),
        });

        await payload.update({
          collection: "products",
          id: product.id,
          data: { upsellEmailSent: true },
        });

        count++;
        payload.logger.info(
          `[Upsell] Notified ${emails.length} user(s) for product ${product.id}`,
        );
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        payload.logger.error(`[Upsell] Product ${product.id}: ${message}`);
      }
    }

    return count;
  }

  // ─────────────────────────────────────────────
  // 🧪 TEST EMAIL
  // ─────────────────────────────────────────────

  /**
   * Sends a test notification for a specific product, ignoring all date filters.
   * Useful for verifying SMTP config and template rendering.
   */
  static async sendTestNotification(productId: string, payload: Payload) {
    const product = await payload.findByID({
      collection: "products",
      id: productId,
      depth: 1,
    });

    if (!product) throw new Error("Product not found");

    const tenantId = this.resolveTenantId(product);
    if (!tenantId) throw new Error("No tenant linked to product");

    const emails = await this.getTenantEmails(payload, tenantId);
    if (!emails.length) throw new Error("No user emails found for this tenant");

    const productName = product.name || "Test Product";

    await payload.sendEmail({
      to: emails,
      subject: `[TEST] Listing Expiry Warning: ${productName}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px;">
          <p style="display: inline-block; padding: 4px 10px; background: #fee2e2; color: #dc2626; font-size: 12px; font-weight: 600; border-radius: 4px; margin-bottom: 12px;">TEST NOTIFICATION</p>
          <h2 style="color: #d97706; margin-top: 0;">⏳ Your listing is about to expire!</h2>
          <div style="background: #fef3c7; padding: 15px; border-left: 4px solid #d97706; border-radius: 4px; margin: 16px 0;">
            <strong>Product:</strong> ${productName}<br/>
            <strong>Product ID:</strong> ${product.id}<br/>
            <strong>Expiry Date:</strong> ${product.expiryDate ? new Date(product.expiryDate).toLocaleString() : "N/A"}
          </div>
          <p style="color: #6b7280; font-size: 14px;">This is a test of the notification system. No action needed.</p>
        </div>
      `,
    });

    return { success: true, emails };
  }

  // ─────────────────────────────────────────────
  // 📧 EMAIL TEMPLATES
  // ─────────────────────────────────────────────

  private static expiryTemplate(product: Product): string {
    const productName = product.name || "Your Product";
    const expiryDate = product.expiryDate
      ? new Date(product.expiryDate).toLocaleString()
      : "Soon";
    const productUrl = `${APP_URL}/admin/collections/products/${product.id}`;

    return `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #d97706; margin-top: 0;">⏳ Your listing is about to expire!</h2>
        <p>Hello,</p>
        <p>This is a courtesy reminder that your listing <strong>"${productName}"</strong> on our marketplace will expire soon.</p>
        <p>Once it expires, it will no longer be visible to potential buyers in search results.</p>
        <div style="background: #fef3c7; padding: 15px; border-left: 4px solid #d97706; border-radius: 4px; margin: 20px 0;">
          <strong>Product:</strong> ${productName}<br/>
          <strong>Expiry Date:</strong> ${expiryDate}
        </div>
        <p>To keep your listing active, please visit your dashboard to renew your subscription.</p>
        <div style="text-align: center; margin: 28px 0;">
          <a href="${productUrl}"
             style="display: inline-block; padding: 12px 28px; background: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600;">
            Renew Now
          </a>
        </div>
        <p style="margin-top: 28px; font-size: 12px; color: #9ca3af;">
          If you have already renewed, please ignore this message.
        </p>
      </div>
    `;
  }

  private static upsellTemplate(product: Product): string {
    const productName = product.name || "Your Product";
    const productUrl = `${APP_URL}/admin/collections/products/${product.id}`;

    return `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #2563eb; margin-top: 0;">🚀 Enjoying your free listing?</h2>
        <p>Hello,</p>
        <p>Your product <strong>"${productName}"</strong> has been live for 24 hours. Did you know you can get up to <strong>10x more views</strong> by upgrading to a featured plan?</p>
        <p>Our premium plans offer:</p>
        <ul style="line-height: 1.8;">
          <li>Top placement in search results</li>
          <li>Featured badges to build trust</li>
          <li>Longer listing duration</li>
        </ul>
        <div style="text-align: center; margin: 28px 0;">
          <a href="${productUrl}"
             style="display: inline-block; padding: 12px 28px; background: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600;">
            Upgrade My Listing
          </a>
        </div>
        <p style="font-size: 12px; color: #9ca3af;">
          Currently on: Free Plan
        </p>
      </div>
    `;
  }
}
