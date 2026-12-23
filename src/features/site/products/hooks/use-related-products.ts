"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchProductSearch } from "@/shared/lib/apis/product-search-query";
import { productQueryKeys } from "@/shared/lib/constants/product-query.constant";

const RELATED_PRODUCTS_LIMIT = 9;

export function useRelatedProducts(categoryId: string) {
  return useQuery({
    queryKey: productQueryKeys.related(categoryId),
    queryFn: ({ signal }) =>
      fetchProductSearch({ categoryId, limit: RELATED_PRODUCTS_LIMIT }, signal),
  });
}
