import "server-only";

import { cache } from "react";

import { getCategories } from "@/shared/lib/apis/categories.api";

import {
  parseTableQuery,
  type TableSearchParams,
} from "../../../lib/utils/table-query.util";
import {
  CATEGORIES_MAX_PAGE_SIZE,
  CATEGORIES_PAGE_SIZE,
  CATEGORY_SEARCH_MAX_LENGTH,
} from "../constants/categories.constant";

export function getCategoriesQuery(searchParams: TableSearchParams) {
  return parseTableQuery(searchParams, {
    pageSize: CATEGORIES_PAGE_SIZE,
    maxPageSize: CATEGORIES_MAX_PAGE_SIZE,
    searchMaxLength: CATEGORY_SEARCH_MAX_LENGTH,
  });
}

interface GetCategoriesParams {
  page: number;
  limit: number;
  search?: string;
}

const fetchDashboardCategories = cache(
  async (page: number, limit: number, search: string) => {
    const result = await getCategories({
      page,
      limit,
      search: search || undefined,
    });

    return result.payload;
  },
);

export function getDashboardCategories({
  page,
  limit,
  search,
}: GetCategoriesParams) {
  return fetchDashboardCategories(page, limit, search ?? "");
}
