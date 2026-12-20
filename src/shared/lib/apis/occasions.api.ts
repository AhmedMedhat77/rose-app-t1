import "server-only";

import { apiFetch, type ApiFetchOptions } from "./fetch.api";
import type { IOccasionsItem } from "@/features/site/products/types/occasions.types";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

export function getOccasions(
  query: NonNullable<ApiFetchOptions["query"]>,
  signal?: AbortSignal,
) {
  return apiFetch<IPaginatedPayload<IOccasionsItem>>("/occasions", {
    query,
    signal,
  });
}
