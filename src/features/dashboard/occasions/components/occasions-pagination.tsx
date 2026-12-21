import { Pagination } from "@/shared/ui/pagination";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import { PaginationSkeleton } from "@/shared/skeletons/pagination.skeleton";

import type { OccasionsQueryProps } from "../lib/types/occasion-management.types";
import {
  getDashboardOccasions,
  getOccasionsQuery,
} from "../lib/utils/occasions-query.util";

async function OccasionsPaginationContent({
  searchParams,
}: OccasionsQueryProps) {
  const query = getOccasionsQuery(await searchParams);
  const result = await getDashboardOccasions(query).catch(() => null);

  if (!result || result.metadata.total <= 0) {
    return null;
  }

  return (
    <Pagination
      className="mb-10"
      totalItems={result.metadata.total}
      pageSize={result.metadata.limit}
    />
  );
}

export function OccasionsPagination({ searchParams }: OccasionsQueryProps) {
  return (
    <SuspenseReveal fallback={<PaginationSkeleton />}>
      <OccasionsPaginationContent searchParams={searchParams} />
    </SuspenseReveal>
  );
}
