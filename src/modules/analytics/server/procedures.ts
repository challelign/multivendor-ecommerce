import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";
import { AnalyticsService } from "@/services/analytics.service";

/**
 * TRPC router for interaction analytics and tenant reporting.
 */
export const analyticsRouter = createTRPCRouter({
  /**
   * Logs a "Chat with Seller" interaction.
   */
  logChatClick: baseProcedure
    .input(z.object({
      productId: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      await AnalyticsService.logChatClick(input.productId, ctx.db);
      return { success: true };
    }),

  /**
   * Logs a product view.
   */
  logView: baseProcedure
    .input(z.object({
      productId: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      await AnalyticsService.logView(input.productId, ctx.db);
      return { success: true };
    }),

  /**
   * Fetches analytics stats for a tenant.
   * Requires tenantId from context or input.
   */
  getTenantStats: baseProcedure
    .input(z.object({
      tenantId: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      // In a real scenario, we should verify the user belongs to the tenant
      // For now, we trust the tenantId but it should ideally come from ctx.user.tenants
      return await AnalyticsService.getTenantStats(input.tenantId, ctx.db);
    }),
});
