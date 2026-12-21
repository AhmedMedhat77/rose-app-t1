import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

export function getMetadataBaseUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    process.env.NEXT_AUTH_URL ??
    process.env.NEXTAUTH_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

  if (raw) {
    try {
      return new URL(raw);
    } catch {
      // Fall back to localhost when an env value is not a valid URL
    }
  }

  return new URL("http://localhost:3000");
}

export function resolveMetadataLocale(locale: string) {
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export function getOpenGraphLocale(locale: string) {
  return locale === "ar" ? "ar_EG" : "en_US";
}

export function buildLocalizedAlternates(locale: string, path: string) {
  const normalizedPath =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonical = `/${locale}${normalizedPath}`;
  const languages = Object.fromEntries(
    routing.locales.map((loc) => [loc, `/${loc}${normalizedPath}`]),
  );

  return {
    canonical,
    languages: {
      ...languages,
      "x-default": `/${routing.defaultLocale}${normalizedPath}`,
    },
  };
}

interface BuildPageMetadataOptions {
  locale: string;
  path: string;
  title: string;
  description: string;
  images?: string[];
  noIndex?: boolean;
}

export async function buildPageMetadata({
  locale,
  path,
  title,
  description,
  images,
  noIndex = false,
}: BuildPageMetadataOptions): Promise<Metadata> {
  const resolvedLocale = resolveMetadataLocale(locale);
  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: "Metadata",
  });
  const alternates = buildLocalizedAlternates(resolvedLocale, path);

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: getOpenGraphLocale(resolvedLocale),
      alternateLocale: routing.locales
        .filter((loc) => loc !== resolvedLocale)
        .map(getOpenGraphLocale),
      title,
      description,
      url: alternates.canonical,
      ...(images?.length ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images?.length ? { images } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export async function getLocalizedPageMetadata({
  locale,
  pageKey,
  path,
  noIndex = false,
}: {
  locale: string;
  pageKey: string;
  path: string;
  noIndex?: boolean;
}): Promise<Metadata> {
  const resolvedLocale = resolveMetadataLocale(locale);
  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: "Metadata",
  });

  return buildPageMetadata({
    locale: resolvedLocale,
    path,
    title: t(`${pageKey}Title`),
    description: t(`${pageKey}Description`),
    noIndex,
  });
}
