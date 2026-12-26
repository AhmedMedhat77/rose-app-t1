"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { removeCartItemAction } from "../lib/actions/remove-cart-item.action";
import { cartQueryKey } from "@/shared/lib/constants/cart-query.constant";

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cartItemId: string) => {
      return removeCartItemAction(cartItemId);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
    onError: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });
}
