import { initTRPC } from "@trpc/server";
import { getPayload } from "payload";
import { cache } from "react";
import config from "@payload-config";
import superjson from "superjson";
import { getLocale } from "next-intl/server";
import { headers } from "next/headers";

export const createTRPCContext = cache(async () => {
  /**
   * @see: https://trpc.io/docs/server/context
   */
  let locale = "en";
  try {
    const heads = await headers();
    const trpcLocale = heads.get("x-trpc-locale");

    if (trpcLocale) {
      locale = trpcLocale;
    } else {
      locale = await getLocale();
    }
    console.log("[TRPC Context] Detected locale:", locale);
  } catch (e) {
    console.log("[TRPC Context] Failed to get locale, falling back to 'en'");
  }
  const payload = await getPayload({ config });
  return { userId: "user_123", locale, db: payload };
});
export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

// Avoid exporting the entire t-object
// since it's not very descriptive.
// For instance, the use of a t variable
// is common in i18n libraries.
const t = initTRPC.context<Context>().create({
  /**
   * @see https://trpc.io/docs/server/data-transformers
   */
  transformer: superjson,
});
// Base router and procedure helpers
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
// export const baseProcedure = t.procedure;
export const baseProcedure = t.procedure;
