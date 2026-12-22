"use client";

import { OCCASIONS_ENDPOINT } from "../lib/constants/product-endpoint.constant";
import { FILTER_KEYS } from "../lib/constants/filters.constant";
import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";
import { useInfiniteFilterQuery } from "./use-infinite-filter-query";

const OCCASIONS_PAGE_SIZE = 20;

export function useOccasions() {
  return useInfiniteFilterQuery<IOccasionsItem>({
    queryKey: [FILTER_KEYS.OCCASION, OCCASIONS_PAGE_SIZE],
    endpoint: OCCASIONS_ENDPOINT,
    pageSize: OCCASIONS_PAGE_SIZE,
  });
}
