"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCartItemAction } from "../lib/actions/add-cart-item.action";

import type { IAddToCartPayload } from "@/shared/lib/types/cart.types";
import { cartQueryKey } from "@/shared/lib/constants/cart-query.constant";

export function useAddCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IAddToCartPayload) => {
      return addCartItemAction(payload);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
    onError: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });
}
