import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { RetryButton } from "@/shared/components/retry-button";
import { getCachedProductsPage } from "@/shared/lib/apis/products.api";

import { getProductsQuery } from "../lib/utils/products-query.util";
import { ProductsTableSkeleton } from "../skeleton/product-table-skeleton";
import type { ProductsQueryProps } from "@/features/site/products/types/product";
import { ProductsTable } from "./products-table";

async function ProductsContent({ searchParams }: ProductsQueryProps) {
  const t = await getTranslations("Dashboard");

  const query = getProductsQuery(await searchParams);

  const result = await getCachedProductsPage(
    query.page,
    query.limit,
    query.search,
  ).catch(() => null);

  if (!result) {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <p role="alert" className="text-text-danger text-center">
          {t("products-error")}
        </p>

        <RetryButton label={t("retry")} />
      </div>
    );
  }

  return <ProductsTable products={result.data} />;
}

export function ProductsSection({ searchParams }: ProductsQueryProps) {
  return (
    <Suspense fallback={<ProductsTableSkeleton />}>
      <ProductsContent searchParams={searchParams} />
    </Suspense>
  );
}
