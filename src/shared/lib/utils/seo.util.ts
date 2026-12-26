import "server-only";

import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  DEFAULT_OG_IMAGE,
  META_DESCRIPTION_MAX,
  OG_LOCALE,
  SITE_NAME,
} from "@/shared/lib/constants/site.constant";

export type SeoPageKey =
  | "home"
  | "products"
  | "categories"
  | "occasions"
  | "about"
  | "contact"
  | "faqs"
  | "privacy"
  | "terms"
  | "cart"
  | "wishlist"
  | "checkout"
  | "orders"
  | "account"
  | "login"
  | "register"
  | "forgotPassword"
  | "paymentVerification"
  | "unauthorized"
  | "dashboard"
  | "dashboardOverview"
  | "dashboardProducts"
  | "dashboardCategories"
  | "dashboardCategoryAdd"
  | "dashboardProductAdd"
  | "dashboardCategoryEdit"
  | "dashboardOccasions"
  | "dashboardOccasionAdd"
  | "dashboardOccasionEdit"
  | "dashboardAccount"
  | "dashboardChangePassword"
  | "notFound";

type MetadataParams = { params: Promise<{ locale: string }> };

type BuildMetadataInput = {
  locale: string;
  href: string;
  title: string;
  description: string;
  /** Pages behind auth or with per-user content set this to false. */
  index?: boolean;
  follow?: boolean;
  siteName?: string;
  /** Use the title as-is, without the "%s | Rose" template. */
  absoluteTitle?: boolean;
  image?: { url: string; alt: string; width?: number; height?: number };
};

type AppLocale = (typeof routing.locales)[number];

export function toLocale(locale: string): AppLocale {
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export function localizedUrl(locale: string, href: string) {
  return getPathname({ locale: toLocale(locale), href });
}

/** hreflang map for every locale plus x-default. Paths are relative to metadataBase. */
export function languageAlternates(href: string) {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    languages[locale] = localizedUrl(locale, href);
  }
  languages["x-default"] = localizedUrl(routing.defaultLocale, href);

  return languages;
}

export function truncateDescription(text: string) {
  const plain = text.replace(/\s+/g, " ").trim();
  if (plain.length <= META_DESCRIPTION_MAX) return plain;

  return `${plain.slice(0, META_DESCRIPTION_MAX - 1).trimEnd()}…`;
}

export function buildMetadata({
  locale,
  href,
  title,
  description,
  index = true,
  follow = true,
  siteName = SITE_NAME,
  absoluteTitle = false,
  image,
}: BuildMetadataInput): Metadata {
  const url = localizedUrl(locale, href);
  const safeDescription = truncateDescription(description);
  const ogLocale = OG_LOCALE[toLocale(locale)];
  const ogImage = image ?? { ...DEFAULT_OG_IMAGE, alt: title };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: safeDescription,
    alternates: { canonical: url, languages: languageAlternates(href) },
    robots: { index, follow },
    openGraph: {
      type: "website",
      siteName,
      title,
      description: safeDescription,
      url,
      locale: ogLocale,
      alternateLocale: Object.values(OG_LOCALE).filter(
        (value) => value !== ogLocale,
      ),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: safeDescription,
      images: [ogImage.url],
    },
  };
}

/**
 * Builds `generateMetadata` for a static page from the `Metadata.<key>` translations.
 * Usage in a route file: `export const generateMetadata = pageMetadata("products", "/products");`
 */
export function pageMetadata(
  key: SeoPageKey,
  href: string,
  options: Pick<BuildMetadataInput, "index" | "follow" | "absoluteTitle"> = {},
) {
  return async function generateMetadata({
    params,
  }: MetadataParams): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata" });

    return buildMetadata({
      locale,
      href,
      title: t(`${key}Title`),
      description: t(`${key}Description`),
      siteName: t("siteName"),
      ...options,
    });
  };
}
