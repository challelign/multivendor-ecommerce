import { initTRPC } from "@trpc/server";
import { getPayload } from "payload";
import { cache } from "react";
import config from "@payload-config";
import superjson from "superjson";
import { getLocale } from "next-intl/server";
import { headers } from "next/headers";

export const createTRPCContext = cache(async () => {
  let locale = "en";
  let user = null;

  const payload = await getPayload({ config });

  try {
    const heads = await headers();
    const trpcLocale = heads.get("x-trpc-locale");

    if (trpcLocale) {
      locale = trpcLocale;
    } else {
      // Safely try to get locale from path if possible, or fallback
      // Calling getLocale() here can sometimes cause issues in certain CI/CD or build steps
      try {
        locale = await getLocale();
      } catch (e) {
        console.warn("[TRPC Context] Could not get locale from next-intl, using 'en'");
      }
    }

    // Get real user from session
    const authResult = await payload.auth({ headers: heads });
    user = authResult.user;
  } catch (e) {
    console.error("[TRPC Context] Error accessing headers or auth:", e);
  }

  return { 
    userId: user?.id || null, 
    user,
    locale, 
    db: payload 
  };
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
