import { getToken } from "next-auth/jwt";
import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";

import { routing } from "./i18n/routing";
import {
  SESSION_COOKIE,
  SESSION_SECRET,
} from "@/shared/lib/constants/session-token.constant";
import { ROLE } from "./features/site/auth/types/auth.types";
const intlMiddleware = createMiddleware(routing);

const localePrefix = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

const PROTECTED_ROUTES: string[] = [
  "/account",
  "/orders",
  "/checkout",
  "/dashboard",
];

function isProtectedRoute(pathname: string) {
  return PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

function isDashboardRoute(pathname: string) {
  return pathname === "/dashboard" || pathname.startsWith("/dashboard/");
}

function generateURL(path: string, locale: string, request: NextRequest) {
  const url = new URL(`/${locale}${path}`, request.nextUrl.origin);

  request.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.set(key, value);
  });

  return url;
}

export default async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  const locale = path.match(localePrefix)?.[1] ?? routing.defaultLocale;
  const pathname = path.replace(localePrefix, "") || "/";

  const token = await getToken({
    req: request,
    secret: SESSION_SECRET,
    cookieName: SESSION_COOKIE.name,
  });

  // Redirect unauthenticated users to login.
  if (!token && isProtectedRoute(pathname)) {
    const loginUrl = generateURL("/login", locale, request);

    loginUrl.searchParams.set(
      "callbackUrl",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );

    return NextResponse.redirect(loginUrl);
  }

  // Only ADMIN and SUPER_ADMIN can access dashboard routes.
  if (token && isDashboardRoute(pathname)) {
    const userRole = token.role ?? token.user?.role;

    const isAdmin = userRole === ROLE.ADMIN || userRole === ROLE.SUPER_ADMIN;

    if (!isAdmin) {
      const unauthorizedUrl = new URL(
        `/${locale}/unauthorized`,
        request.nextUrl.origin,
      );

      return NextResponse.redirect(unauthorizedUrl);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
