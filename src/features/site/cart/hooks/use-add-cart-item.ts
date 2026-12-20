"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCartItemAction } from "../lib/actions/add-cart-item.action";

import type { IAddToCartPayload } from "../lib/types/cart.types";
import { cartQueryKey } from "./use-cart";

export function useAddCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IAddToCartPayload) => {
      return addCartItemAction(payload);
    },
    // Returning the promise keeps the mutation pending until the cart refetches,
    // so the button spinner ends when the new count shows.
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: cartQueryKey,
      }),
  });
}
