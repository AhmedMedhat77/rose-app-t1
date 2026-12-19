import { Pagination } from "@/shared/ui/pagination";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";

import { getCategories } from "../lib/apis/categories.api";
import { getCategoriesQuery } from "../lib/utils/categories-query.util";
import { CategoriesPaginationSkeleton } from "../skeletons/categories-pagination.skeleton";
import type { CategoriesQueryProps } from "../types/categories.types";

async function CategoriesPaginationContent({
  searchParams,
}: CategoriesQueryProps) {
  const query = getCategoriesQuery(await searchParams);
  const result = await getCategories(query).catch(() => null);

  if (!result || result.metadata.total <= 0) {
    return null;
  }

  const { metadata } = result;

  return (
    <Pagination
      className="mb-10"
      totalItems={metadata.total}
      pageSize={metadata.limit}
    />
  );
}

export function CategoriesPagination({ searchParams }: CategoriesQueryProps) {
  return (
    <SuspenseReveal fallback={<CategoriesPaginationSkeleton />}>
      <CategoriesPaginationContent searchParams={searchParams} />
    </SuspenseReveal>
  );
}
