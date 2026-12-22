"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { clearCartAction } from "../lib/actions/clear-cart.action";
import { cartQueryKey } from "@/shared/lib/constants/cart-query.constant";

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return clearCartAction();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
    onError: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });
}
