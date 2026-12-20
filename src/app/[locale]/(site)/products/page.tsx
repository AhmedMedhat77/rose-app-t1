import { Suspense } from "react";

import ProductsFilters from "@/features/site/products/components/products-filters/products-filters";
import ProductList from "@/features/site/products/components/products-list";
import { parseProductsSearchParams } from "@/features/site/products/lib/utils/products-search-params.util";
import { ProductsListSkeleton } from "@/features/site/products/skeletons/products-list.skeleton";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

interface ProductsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

interface ProductsResultsProps {
  searchParams: ProductsPageProps["searchParams"];
}

export const generateMetadata = pageMetadata("products", "/products");

async function ProductsResults({ searchParams }: ProductsResultsProps) {
  const params = await searchParams;
  return <ProductList filters={parseProductsSearchParams(params)} />;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <Suspense fallback={null}>
          <ProductsFilters />
        </Suspense>

        <div className="min-w-0 flex-1">
          <Suspense fallback={<ProductsListSkeleton />}>
            <ProductsResults searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
