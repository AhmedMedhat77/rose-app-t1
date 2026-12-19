import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import ProductsFilters from "@/features/products/components/products-filters/products-filters";
import ProductList from "@/features/products/components/products-list";
import { ProductsListSkeleton } from "@/features/products/skeletons/products-list.skeleton";
import { parseProductsSearchParams } from "@/features/products/lib/utils/products-search-params.util";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

interface ProductsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

interface ProductsResultsProps {
  searchParams: ProductsPageProps["searchParams"];
}

export async function generateMetadata({
  params,
}: Pick<ProductsPageProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "products",
    path: "/products",
  });
}

async function ProductsResults({ searchParams }: ProductsResultsProps) {
  const params = await searchParams;
  return <ProductList filters={parseProductsSearchParams(params)} />;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const t = await getTranslations("Metadata");

  return (
    <div className="container mx-auto min-h-screen">
      <h1 className="sr-only">{t("productsTitle")}</h1>
      <div className="flex min-h-screen justify-between gap-6.25">
        <div className="w-75.25">
          <ProductsFilters />
        </div>

        <div className="w-238.5">
          <Suspense fallback={<ProductsListSkeleton />}>
            <ProductsResults searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
