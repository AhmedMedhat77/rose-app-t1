"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchProduct } from "@/shared/lib/apis/fetch-product";
import type { IProductOverview } from "@/features/site/products/types/product";

export const productOverviewQueryKey = (productId: string) =>
  ["products", "detail", productId] as const;

/** `initialProduct` comes from the server render. `undefined` means fetch on the client. */
export function useProductOverview(
  productId: string,
  initialProduct?: IProductOverview | null,
) {
  return useQuery({
    queryKey: productOverviewQueryKey(productId),
    queryFn: ({ signal }) => fetchProduct(productId, signal),
    initialData: initialProduct,
  });
}
