import { Suspense } from "react";

import { Pagination } from "@/shared/ui/pagination";
import { getCachedProductsPage } from "@/shared/lib/apis/products.api";

import { getProductsQuery } from "../lib/utils/products-query.util";
import type { ProductsQueryProps } from "@/features/site/products/types/product";

async function ProductsPaginationContent({ searchParams }: ProductsQueryProps) {
  const query = getProductsQuery(await searchParams);

  const result = await getCachedProductsPage(
    query.page,
    query.limit,
    query.search,
  ).catch(() => null);

  if (!result) return null;

  return (
    <div className="flex justify-center">
      <Pagination
        totalItems={result.metadata.total}
        pageSize={result.metadata.limit}
      />
    </div>
  );
}

export function ProductsPagination({ searchParams }: ProductsQueryProps) {
  return (
    <Suspense>
      <ProductsPaginationContent searchParams={searchParams} />
    </Suspense>
  );
}
