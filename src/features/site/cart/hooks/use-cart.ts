"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchCart } from "../lib/apis/cart-query";

import { cartQueryKey } from "@/shared/lib/constants/cart-query.constant";

export function useCart(enabled = true) {
  return useQuery({
    queryKey: cartQueryKey,
    queryFn: ({ signal }) => fetchCart(signal),
    enabled,
  });
}
