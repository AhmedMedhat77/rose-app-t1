import { Suspense } from "react";

import ProductsFilters from "@/features/site/products/components/products-filters/products-filters";
import ProductList from "@/features/site/products/components/products-list";
import { ProductsListSkeleton } from "@/features/site/products/skeletons/products-list.skeleton";
import { GetAllProductsParams } from "@/features/site/products/lib/types/all-products";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("products", "/products");

interface PropsFilters {
  searchParams: Promise<GetAllProductsParams>;
}

async function ProductListContent({ searchParams }: PropsFilters) {
  const filters = await searchParams;

  return <ProductList filters={filters} />;
}

export default function Products({ searchParams }: PropsFilters) {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <Suspense fallback={null}>
          <ProductsFilters />
        </Suspense>

        <div className="min-w-0 flex-1">
          <Suspense fallback={<ProductsListSkeleton />}>
            <ProductListContent searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
