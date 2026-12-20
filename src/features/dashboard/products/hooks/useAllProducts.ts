"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { GetAllProductsParams } from "../lib/types/allProducts";
import { getAllProducts } from "../lib/apis/allProducts.api";

export default function useAllProducts(params: GetAllProductsParams) {
  return useQuery({
    queryKey: ["allProducts", params],
    queryFn: ({ signal }) => getAllProducts(params, signal),
    placeholderData: keepPreviousData,
  });
}
