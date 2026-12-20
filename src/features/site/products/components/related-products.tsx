"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import type { IProduct } from "@/features/site/products/types/product";
import type { IApiResponse, IPaginatedPayload } from "@/shared/lib/types/api";
import SectionsTitle from "@/shared/components/SectionsTitle";
import ProductsCarousel from "@/shared/components/products-carousel";
import { ProductsCarouselSkeleton } from "@/shared/skeletons/products-carousel.skeleton";

const RELATED_PRODUCTS_LIMIT = 9;

interface RelatedProductsProps {
  productId: string;
  categoryId: string;
}

async function fetchRelatedProducts(
  categoryId: string,
  signal: AbortSignal,
): Promise<IProduct[]> {
  const params = new URLSearchParams({
    categoryId,
    limit: String(RELATED_PRODUCTS_LIMIT),
  });
  const response = await fetch(`/api/products/search?${params}`, {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to load related products (${response.status})`);
  }

  const result: IApiResponse<IPaginatedPayload<IProduct>> =
    await response.json();

  if (!result.status) {
    throw new Error(result.message || "Failed to load related products");
  }

  return result.payload.data;
}

export function RelatedProducts({
  productId,
  categoryId,
}: RelatedProductsProps) {
  // Translation
  const t = useTranslations();

  // Query
  const { data, isPending } = useQuery({
    queryKey: ["products", "related", categoryId],
    queryFn: ({ signal }) => fetchRelatedProducts(categoryId, signal),
  });

  return (
    <section className="mt-16 mb-24 flex flex-col">
      <div className="mb-4 flex justify-start">
        <SectionsTitle mainTitle={t("Product.relatedProducts")} />
      </div>
      {isPending && <ProductsCarouselSkeleton />}
      {!isPending && !data && <p>{t("ProductsCarousel.error")}</p>}
      {data && (
        <ProductsCarousel
          productsList={data.filter((product) => product.id !== productId)}
        />
      )}
    </section>
  );
}
