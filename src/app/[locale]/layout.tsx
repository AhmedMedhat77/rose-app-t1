import {
  geistMono,
  greatVibes,
  monsieur,
  sarabun,
  tajawal,
} from "@/shared/lib/constants/fonts.constant";
import {
  parseResolved,
  parseTheme,
  resolveTheme,
  systemCookie,
  themeCookie,
} from "@/shared/lib/utils/theme.util";
import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";
import "../globals.css";

import NextAuthProvider from "@/shared/providers/next-auth.provider";
import { ThemeProvider } from "@/shared/providers/theme.context";
import { QueryProvider } from "@/shared/providers/query-provider";
import { CartProvider } from "@/features/site/cart/context/cart-provider";
import { CouponProvider } from "@/features/site/summary/context/coupon-provider";
import { Toaster } from "@/shared/ui/toast";
import { GuestWishlistMerger } from "@/features/site/wishlist/components/guest-wishlist-merger";
import { DeliveryLocationProvider } from "@/features/site/addresses/context/delivery-location-context";
import {
  OG_LOCALE,
  SITE_NAME,
  SITE_URL,
  THEME_COLOR,
} from "@/shared/lib/constants/site.constant";
import { toLocale } from "@/shared/lib/utils/seo.util";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const siteName = t("siteName");

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { template: `%s | ${siteName}`, default: t("home.title") },
    description: t("home.description"),
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: {
      type: "website",
      siteName,
      locale: OG_LOCALE[toLocale(locale)],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
};

// The <html> theme class is resolved from the request cookie, so this route
// cannot be prerendered into a static shell. Block on the server instead of
// streaming — the root element itself can't sit behind a Suspense fallback.
export const instant = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Direction for HTML
  const dir = locale === "ar" ? "rtl" : "ltr";

  // Resolve the theme from cookies during render so <html> ships with the
  // right class and there is no flash before hydration.
  const cookieStore = await cookies();
  const theme = parseTheme(cookieStore.get(themeCookie)?.value);
  const systemTheme = parseResolved(cookieStore.get(systemCookie)?.value);
  const resolvedTheme = resolveTheme(theme, systemTheme);

  return (
    <html
      suppressHydrationWarning
      lang={locale}
      dir={dir}
      // Smooth for in-page scrolls only; Next switches it off for route navigations.
      data-scroll-behavior="smooth"
      className={`${sarabun.variable} ${tajawal.variable} ${geistMono.variable} ${monsieur.variable} ${greatVibes.variable} ${resolvedTheme} h-full antialiased`}
    >
      <body
        className="dark:bg-bg-subtle flex min-h-full flex-col"
        suppressHydrationWarning
      >
        <NextAuthProvider>
          <ThemeProvider initialTheme={theme} initialSystemTheme={systemTheme}>
            <NextIntlClientProvider>
              <QueryProvider>
                <CartProvider>
                  <CouponProvider>
                    <GuestWishlistMerger />
                    <DeliveryLocationProvider>
                      <div className="flex-1">{children}</div>
                    </DeliveryLocationProvider>
                  </CouponProvider>
                </CartProvider>
              </QueryProvider>
              <Toaster />
            </NextIntlClientProvider>
          </ThemeProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}
