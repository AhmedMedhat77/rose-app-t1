"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAllProducts } from "../lib/apis/all-products-query";
import { GetAllProductsParams } from "../lib/types/all-products";

export default function useAllProducts(params: GetAllProductsParams) {
  return useQuery({
    queryKey: ["allProducts", params],

    queryFn: () => getAllProducts(params),

    placeholderData: keepPreviousData,
  });
}
