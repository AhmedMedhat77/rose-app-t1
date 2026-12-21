"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { IProductListParams } from "@/features/site/products/types/product";
import { getProductsAction } from "../lib/actions/products.actions";

export default function useAllProducts(params: IProductListParams = {}) {
  return useQuery({
    queryKey: ["allProducts", params],
    queryFn: () => getProductsAction(params),
    placeholderData: keepPreviousData,
  });
}
