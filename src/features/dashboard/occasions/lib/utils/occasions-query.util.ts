import "server-only";

import { cache } from "react";

import { getOccasions } from "@/shared/lib/apis/occasions.api";

import {
  OCCASIONS_MAX_PAGE_SIZE,
  OCCASIONS_PAGE_SIZE,
  OCCASION_SEARCH_MAX_LENGTH,
} from "../constants/occasions.constant";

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

  return trimmed.slice(0, OCCASION_SEARCH_MAX_LENGTH);
}

export function getOccasionsQuery(
  searchParams: Record<string, string | string[] | undefined>,
) {
  return {
    page: parsePositiveInteger(searchParams.page) ?? FIRST_PAGE,
    limit: Math.min(
      parsePositiveInteger(searchParams.limit) ?? OCCASIONS_PAGE_SIZE,
      OCCASIONS_MAX_PAGE_SIZE,
    ),
    search: readSearchQuery(searchParams.search),
  };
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
