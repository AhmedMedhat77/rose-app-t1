import "server-only";

import { apiFetch, type ApiFetchOptions } from "@/shared/lib/apis/fetch.api";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

import type { ICategoriesItem } from "../../types/categories.types";

export function getCategories(
  query: NonNullable<ApiFetchOptions["query"]>,
  signal?: AbortSignal,
) {
  return apiFetch<IPaginatedPayload<ICategoriesItem>>("/categories", {
    query,
    signal,
  });
}
