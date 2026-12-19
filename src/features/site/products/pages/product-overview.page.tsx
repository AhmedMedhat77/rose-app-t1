import { Suspense } from "react";

import { JsonLd } from "@/shared/components/json-ld";

import ProductOverviewContent from "../components/product-overview-content";
import ReviewsSection from "../components/product-reviews/reviews-section";
import {
  getProductOverviewSafe,
  productJsonLd,
} from "../lib/utils/product-seo.util";
import ReviewsListSkeleton from "../skeletons/reviews-list.skeleton";

interface ProductOverviewPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ProductOverViewPage({
  params,
}: ProductOverviewPageProps) {
  const { locale, id } = await params;
  // Server render the product so crawlers and the LCP image do not wait for client JS.
  const product = await getProductOverviewSafe(id);

  return (
    <>
      {product && <JsonLd data={productJsonLd(product, locale)} />}
      <ProductOverviewContent
        productId={id}
        initialProduct={product}
        reviewsSlot={
          <Suspense fallback={<ReviewsListSkeleton />}>
            <ReviewsSection productId={id} />
          </Suspense>
        }
      />
    </>
  );
}
