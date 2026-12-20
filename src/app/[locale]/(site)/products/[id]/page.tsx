import type { Metadata } from "next";

import { ProductOverViewPage } from "@/features/site/products";
import type { IProductOverview } from "@/features/site/products/types/product";
import { getProductById } from "@/shared/lib/apis/products.api";
import {
  buildPageMetadata,
  getLocalizedPageMetadata,
} from "@/shared/lib/utils/metadata.util";

interface ProductPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const path = `/products/${encodeURIComponent(id)}`;

  try {
    const product = await getProductById<IProductOverview>(id, {
      cache: "no-store",
    });

    if (!product) {
      return getLocalizedPageMetadata({
        locale,
        pageKey: "productNotFound",
        path,
        noIndex: true,
      });
    }

    return buildPageMetadata({
      locale,
      path,
      title: product.title,
      description: product.description,
      images: product.cover ? [product.cover] : undefined,
    });
  } catch {
    return getLocalizedPageMetadata({
      locale,
      pageKey: "productFallback",
      path,
    });
  }
}

export default ProductOverViewPage;
