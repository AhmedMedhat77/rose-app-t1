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
import type { Metadata } from "next";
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
  getMetadataBaseUrl,
  getOpenGraphLocale,
  resolveMetadataLocale,
} from "@/shared/lib/utils/metadata.util";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = resolveMetadataLocale(locale);
  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: "Metadata",
  });

  return {
    metadataBase: getMetadataBaseUrl(),
    title: {
      default: t("siteTitle"),
      template: `%s | ${t("siteName")}`,
    },
    description: t("siteDescription"),
    icons: "/favicon.ico",
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: getOpenGraphLocale(resolvedLocale),
      alternateLocale: routing.locales
        .filter((loc) => loc !== resolvedLocale)
        .map(getOpenGraphLocale),
      title: t("siteTitle"),
      description: t("siteDescription"),
    },
  };
}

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
                      <main className="flex-1">{children}</main>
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
