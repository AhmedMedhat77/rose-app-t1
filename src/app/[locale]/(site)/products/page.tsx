import { Suspense } from "react";

import ProductsFilters from "@/features/site/products/components/products-filters/products-filters";
import ProductList from "@/features/site/products/components/products-list";
import { ProductsListSkeleton } from "@/features/site/products/skeletons/products-list.skeleton";
import { GetAllProductsParams } from "@/features/site/products/types/allProducts";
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
    <div className="container mx-auto min-h-screen">
      <div className="flex min-h-screen justify-between gap-6.25">
        <div className="w-75.25">
          <Suspense fallback={null}>
            <ProductsFilters />
          </Suspense>
        </div>

        <div className="w-238.5">
          <Suspense fallback={<ProductsListSkeleton />}>
            <ProductListContent searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
