import { Pagination } from "@/shared/ui/pagination";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";

import { CATEGORIES_MAX_PAGE_SIZE } from "../lib/constants/categories.constant";
import {
  getCategoriesQuery,
  getDashboardCategories,
} from "../lib/utils/categories-query.util";
import { PaginationSkeleton } from "@/shared/skeletons/pagination.skeleton";
import type { CategoriesQueryProps } from "../lib/types/category-management.types";

async function CategoriesPaginationContent({
  searchParams,
}: CategoriesQueryProps) {
  const query = getCategoriesQuery(await searchParams);
  const result = await getDashboardCategories(query).catch(() => null);

  if (!result || result.metadata.total <= 0) {
    return null;
  }

  const { metadata } = result;

  return (
    <Pagination
      className="mb-10"
      totalItems={metadata.total}
      pageSize={metadata.limit}
      maxPageSize={CATEGORIES_MAX_PAGE_SIZE}
    />
  );
}

export function CategoriesPagination({ searchParams }: CategoriesQueryProps) {
  return (
    <SuspenseReveal fallback={<PaginationSkeleton />}>
      <CategoriesPaginationContent searchParams={searchParams} />
    </SuspenseReveal>
  );
}
