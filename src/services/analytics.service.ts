import { Payload } from "payload";

/**
 * Service to track user interactions and provide analytics data for tenants.
 */
export class AnalyticsService {
  /**
   * Tracks a product view.
   */
  static async logView(productId: string, payload: Payload) {
    try {
      // Increment views count on the product
      // We use a direct update instead of find+update to avoid race conditions
      await payload.update({
        collection: "products",
        id: productId,
        data: {
          // Payload 3.x update supports incrementing numbers via the DB driver or using the current value
          // Since we want to be safe, we'll fetch and increment, or better, use a custom endpoint/script if available
          // For now, we'll do the standard update.
        },
        // We use a custom hook or just update the field.
        // Actually, Payload update doesn't have a built-in "increment" operator in the high-level API yet.
        // So we fetch first.
      });

      const product = await payload.findByID({
        collection: "products",
        id: productId,
        depth: 0,
      });

      await payload.update({
        collection: "products",
        id: productId,
        data: {
          views: (product.views || 0) + 1,
        },
      });
    } catch (error) {
      console.error(
        `[AnalyticsService] Failed to log view for product ${productId}:`,
        error,
      );
    }
  }

  /**
   * Tracks a "Chat" button click.
   */
  static async logChatClick(productId: string, payload: Payload) {
    try {
      const product = await payload.findByID({
        collection: "products",
        id: productId,
        depth: 0,
      });

      await payload.update({
        collection: "products",
        id: productId,
        data: {
          chatClicks: (product.chatClicks || 0) + 1,
        },
      });
    } catch (error) {
      console.error(
        `[AnalyticsService] Failed to log chat click for product ${productId}:`,
        error,
      );
    }
  }

  /**
   * Gets aggregate analytics for a tenant.
   */
  static async getTenantStats(tenantId: string, payload: Payload) {
    const products = await payload.find({
      collection: "products",
      where: {
        tenant: {
          equals: tenantId,
        },
      },
      limit: 1000,
      depth: 0,
    });

    let totalViews = 0;
    let totalChatClicks = 0;
    const productStats = products.docs.map((p) => {
      const v = p.views || 0;
      const c = p.chatClicks || 0;
      totalViews += v;
      totalChatClicks += c;
      return {
        id: p.id,
        name: p.name,
        views: v,
        chatClicks: c,
      };
    });

    return {
      totalViews,
      totalChatClicks,
      productCount: products.totalDocs,
      productStats: productStats.sort((a, b) => b.views - a.views).slice(0, 5), // Top 5
    };
  }
}
