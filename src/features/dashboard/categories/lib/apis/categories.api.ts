import "server-only";

import { cache } from "react";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import type { IPaginatedPayload } from "@/shared/lib/types/api";
import type { ICategoriesItem } from "@/shared/lib/types/category.types";

interface GetCategoriesParams {
  page: number;
  limit: number;
  search?: string;
}

// The table and the pager both ask for the same page. `cache` joins those
// calls into one request. Arguments are primitives because `cache` compares
// them with Object.is, so a fresh params object would miss every time.
const fetchCategories = cache(
  async (page: number, limit: number, search: string) => {
    const result = await apiFetch<IPaginatedPayload<ICategoriesItem>>(
      "/categories",
      {
        query: {
          page,
          limit,
          search: search || undefined,
        },
      },
    );

    return result.payload;
  },
);

export function getCategories({ page, limit, search }: GetCategoriesParams) {
  return fetchCategories(page, limit, search ?? "");
}
