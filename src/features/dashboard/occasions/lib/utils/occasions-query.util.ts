import "server-only";

import { cache } from "react";

import { getOccasions } from "@/shared/lib/apis/occasions.api";

import {
  parseTableQuery,
  type TableSearchParams,
} from "../../../lib/utils/table-query.util";
import {
  OCCASIONS_MAX_PAGE_SIZE,
  OCCASIONS_PAGE_SIZE,
  OCCASION_SEARCH_MAX_LENGTH,
} from "../constants/occasions.constant";

export function getOccasionsQuery(searchParams: TableSearchParams) {
  return parseTableQuery(searchParams, {
    pageSize: OCCASIONS_PAGE_SIZE,
    maxPageSize: OCCASIONS_MAX_PAGE_SIZE,
    searchMaxLength: OCCASION_SEARCH_MAX_LENGTH,
  });
}

interface GetOccasionsParams {
  page: number;
  limit: number;
  search?: string;
}

const fetchDashboardOccasions = cache(
  async (page: number, limit: number, search: string) => {
    const result = await getOccasions({
      page,
      limit,
      search: search || undefined,
    });

    return result.payload;
  },
);

export function getDashboardOccasions({
  page,
  limit,
  search,
}: GetOccasionsParams) {
  return fetchDashboardOccasions(page, limit, search ?? "");
}
