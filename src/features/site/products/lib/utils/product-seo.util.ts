import "server-only";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { getProductOverview } from "@/features/site/products/lib/apis/product.api";
import { getGalleryImages } from "@/features/site/products/lib/utils/product-gallery.util";
import type { IProductOverview } from "@/features/site/products/types/product";
import { SITE_NAME, SITE_URL } from "@/shared/lib/constants/site.constant";
import {
  buildMetadata,
  localizedUrl,
  truncateDescription,
} from "@/shared/lib/utils/seo.util";
import { getDiscountedPrice } from "@/shared/lib/utils/price";

type ProductMetadataProps = {
  params: Promise<{ locale: string; id: string }>;
};

const CURRENCY = "EGP";

function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

/** The product, or `undefined` when the API fails, so the client query can retry. */
export function getProductOverviewSafe(id: string) {
  return getProductOverview(id).catch(() => undefined);
}

export async function generateProductMetadata({
  params,
}: ProductMetadataProps): Promise<Metadata> {
  const { locale, id } = await params;
  const href = `/products/${id}`;
  const product = await getProductOverviewSafe(id);

  if (!product) {
    const t = await getTranslations({ locale, namespace: "Metadata" });

    return buildMetadata({
      locale,
      href,
      title: t("productFallback.title"),
      description: t("productFallback.description"),
      // Missing product: keep it out of the index. API error: same, until it recovers.
      index: false,
    });
  }

  return buildMetadata({
    locale,
    href,
    title: product.title,
    description: product.description,
    image: { url: absoluteUrl(product.cover), alt: product.title },
  });
}

export function productJsonLd(product: IProductOverview, locale: string) {
  const url = absoluteUrl(localizedUrl(locale, `/products/${product.id}`));
  const price = getDiscountedPrice(product);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": url,
    url,
    name: product.title,
    description: truncateDescription(product.description),
    sku: product.id,
    image: getGalleryImages(product.gallery, product.cover).map(absoluteUrl),
    category: product.category?.title,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: CURRENCY,
      price: price.toFixed(2),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    ...(product.ratings > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.ratings,
        bestRating: 5,
        worstRating: 1,
      },
    }),
  };
}
