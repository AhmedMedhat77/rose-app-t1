import type { MetadataRoute } from "next";

import { getSitemapProducts } from "@/shared/lib/utils/sitemap.util";
import { SITE_URL } from "@/shared/lib/constants/site.constant";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";

// Public, indexable pages only. Private pages never go here.
const STATIC_ROUTES: {
  href: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { href: "/", changeFrequency: "daily", priority: 1 },
  { href: "/products", changeFrequency: "daily", priority: 0.9 },
  { href: "/categories", changeFrequency: "weekly", priority: 0.7 },
  { href: "/occasions", changeFrequency: "weekly", priority: 0.7 },
  { href: "/about", changeFrequency: "monthly", priority: 0.5 },
  { href: "/contact", changeFrequency: "monthly", priority: 0.5 },
  { href: "/faqs", changeFrequency: "monthly", priority: 0.4 },
  { href: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { href: "/terms", changeFrequency: "yearly", priority: 0.2 },
];

function absolute(locale: string, href: string) {
  return `${SITE_URL}${getPathname({ locale, href })}`;
}

function entriesFor(
  href: string,
  extra: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [locale, absolute(locale, href)]),
  );

  return routing.locales.map((locale) => ({
    url: absolute(locale, href),
    alternates: { languages },
    ...extra,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getSitemapProducts();

  return [
    ...STATIC_ROUTES.flatMap(({ href, ...extra }) => entriesFor(href, extra)),
    ...products.flatMap((product) =>
      entriesFor(`/products/${product.id}`, {
        lastModified: product.updatedAt,
        changeFrequency: "weekly",
        priority: 0.8,
        images: product.cover
          ? [new URL(product.cover, SITE_URL).toString()]
          : undefined,
      }),
    ),
  ];
}
