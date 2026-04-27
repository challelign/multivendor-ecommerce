import { categoriesRouter } from "@/modules/categories/server/procedures";
import { createTRPCRouter } from "../init";
import { authRouter } from "@/modules/auth/server/procedures";
import { productsRouter } from "@/modules/products/server/procedures";
import { tagsRouter } from "@/modules/tags/server/procedures";
import { tenantsRouter } from "@/modules/tenants/server/procedures";
import { locationsRouter } from "@/modules/locations/server/procedures";
import { chatRouter } from "@/modules/chat/server/procedures";
import { analyticsRouter } from "@/modules/analytics/server/procedures";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  categories: categoriesRouter,
  products: productsRouter,
  tags: tagsRouter,
  tenants: tenantsRouter,
  locations: locationsRouter,
  chat: chatRouter,
  analytics: analyticsRouter,
});
// export type definition of API
export type AppRouter = typeof appRouter;
