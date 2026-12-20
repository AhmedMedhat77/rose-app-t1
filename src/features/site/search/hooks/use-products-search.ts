"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchProductSearch } from "@/shared/lib/apis/product-search-query";
import { productQueryKeys } from "@/shared/lib/constants/product-query.constant";

const SEARCH_LIMIT = 6;

export function useProductsSearch(debouncedQuery: string, enabled: boolean) {
  const q = debouncedQuery.trim();

  return useQuery({
    queryKey: productQueryKeys.search(q),
    queryFn: ({ signal }) =>
      fetchProductSearch({ limit: SEARCH_LIMIT, search: q }, signal),
    enabled,
  });
}
