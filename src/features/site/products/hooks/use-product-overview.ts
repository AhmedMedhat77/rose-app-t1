"use client";

import { productQueryKeys } from "@/shared/lib/constants/product-query.constant";
import { useQuery } from "@tanstack/react-query";

import { fetchProduct } from "@/shared/lib/apis/product-query";
import type { IProductOverview } from "@/shared/lib/types/product";

/** `initialProduct` comes from the server render. `undefined` means fetch on the client. */
export function useProductOverview(
  productId: string,
  initialProduct?: IProductOverview | null,
) {
  return useQuery({
    queryKey: productQueryKeys.detail(productId),
    queryFn: ({ signal }) => fetchProduct(productId, signal),
    initialData: initialProduct,
  });
}
