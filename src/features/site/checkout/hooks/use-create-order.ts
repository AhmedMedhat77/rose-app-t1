"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cartQueryKey } from "@/shared/lib/constants/cart-query.constant";
import type { ICreateOrderPayload } from "@/shared/lib/types/order.types";

import { createCheckoutSessionAction } from "../lib/actions/create-checkout-session.action";
import { createOrderAction } from "../lib/actions/create-order.action";

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body: ICreateOrderPayload) => {
      const response = await createOrderAction(body);
      if (!response.success) throw new Error(response.message);

      const { order, checkout } = response.payload;
      await queryClient.invalidateQueries({ queryKey: cartQueryKey });

      if (body.paymentMethod === "CASH_ON_DELIVERY") {
        return {
          paymentMethod: body.paymentMethod,
          orderId: order.id,
          checkoutUrl: null,
        };
      }

      let checkoutUrl = checkout?.checkoutUrl;
      if (!checkoutUrl) {
        const session = await createCheckoutSessionAction({
          orderId: order.id,
        });
        if (!session.success) throw new Error(session.message);
        checkoutUrl = session.payload.checkoutUrl;
      }

      if (!checkoutUrl) throw new Error("SOMETHING_WENT_WRONG");

      return {
        paymentMethod: body.paymentMethod,
        orderId: order.id,
        checkoutUrl,
      };
    },
    onError: () => {
      // The payment form displays the mutation error.
    },
  });
}
