import "server-only";

import { cache } from "react";

import { getCategories } from "@/shared/lib/apis/categories.api";

import {
  CATEGORIES_MAX_PAGE_SIZE,
  CATEGORIES_PAGE_SIZE,
  CATEGORY_SEARCH_MAX_LENGTH,
} from "../constants/categories.constant";

const FIRST_PAGE = 1;

function parsePositiveInteger(value: string | string[] | undefined) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : null;
}

function readSearchQuery(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();

  if (!trimmed) return undefined;

  return trimmed.slice(0, CATEGORY_SEARCH_MAX_LENGTH);
}

export function getCategoriesQuery(
  searchParams: Record<string, string | string[] | undefined>,
) {
  return {
    page: parsePositiveInteger(searchParams.page) ?? FIRST_PAGE,
    limit: Math.min(
      parsePositiveInteger(searchParams.limit) ?? CATEGORIES_PAGE_SIZE,
      CATEGORIES_MAX_PAGE_SIZE,
    ),
    search: readSearchQuery(searchParams.search),
  };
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
