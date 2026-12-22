// Public origin used for canonical URLs, hreflang, Open Graph, sitemap and robots.
// Set NEXT_PUBLIC_SITE_URL in every deployed environment.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  process.env.NEXT_AUTH_URL ??
  "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "Rose";

export const THEME_COLOR = { light: "#ffffff", dark: "#18181b" } as const;

// Open Graph locale codes for each app locale.
export const OG_LOCALE = { en: "en_US", ar: "ar_EG" } as const;

export const META_DESCRIPTION_MAX = 160;

// 1200x630 share image. Pages with their own image (products) override it.
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
} as const;
