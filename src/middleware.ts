import createMiddleware from "next-intl/middleware";
import { locales, localePrefix } from "./i18n/navigation";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales,

  // Used when no locale matches
  defaultLocale: "en",
  localePrefix,
});

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Handle localized admin paths (e.g., /en/admin, /am/admin)
  // Payload CMS expects the admin panel at /admin
  const isLocalizedAdmin = locales.some(
    (locale) =>
      pathname === `/${locale}/admin` ||
      pathname.startsWith(`/${locale}/admin/`),
  );

  if (isLocalizedAdmin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  // Bypass admin and api routes
  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) {
    return;
  }

  // For Next.js 15+, sometimes the header isn't automatically set in a way that
  // next-intl/server's getLocale() can see it if it's not a rewrite.
  const locale = locales.find(
    (l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`,
  );

  if (locale) {
    request.headers.set("x-next-intl-locale", locale);
  }

  const response = intlMiddleware(request);

  if (locale) {
    response.headers.set("x-next-intl-locale", locale);
  }

  return response;
}

export const config = {
  // Match only internationalized pathnames
  matcher: ["/", "/(am|en)/:path*", "/((?!_next|_vercel|.*\\..*).*)"],
};
