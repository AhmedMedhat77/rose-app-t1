"use client";

import { useTranslations } from "next-intl";

import ProductsCarousel from "@/shared/components/products-carousel";
import SectionsTitle from "@/shared/components/sections-title";
import { ProductsCarouselSkeleton } from "@/shared/skeletons/products-carousel.skeleton";

import { Button } from "@/shared/ui/button";

import { useRelatedProducts } from "../hooks/use-related-products";

interface RelatedProductsProps {
  productId: string;
  categoryId: string;
}

export function RelatedProducts({
  productId,
  categoryId,
}: RelatedProductsProps) {
  // Translation
  const t = useTranslations();

  // Query
  const { data, isPending, isError, isFetching, refetch } =
    useRelatedProducts(categoryId);

  return (
    <section className="mt-16 mb-24 flex flex-col">
      <div className="mb-4 flex justify-start">
        <SectionsTitle mainTitle={t("Product.relatedProducts")} />
      </div>
      {isPending && <ProductsCarouselSkeleton />}
      {isError && (
        <div className="flex flex-col items-center gap-2">
          <p>{t("ProductsCarousel.error")}</p>
          <Button disabled={isFetching} onClick={() => void refetch()}>
            {t("RouteError.retry")}
          </Button>
        </div>
      )}
      {data && (
        <ProductsCarousel
          productsList={data.filter((product) => product.id !== productId)}
        />
      )}
    </section>
  );
}
