"use client";

import { useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cartQueryKey } from "@/shared/lib/constants/cart-query.constant";
import type { ICreateOrderPayload } from "@/shared/lib/types/order.types";

import { createCheckoutSessionAction } from "../lib/actions/create-checkout-session.action";
import { createOrderAction } from "../lib/actions/create-order.action";

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const pendingCheckout = useRef<{
    requestKey: string;
    orderId: string;
  } | null>(null);

  return useMutation({
    mutationFn: async (body: ICreateOrderPayload) => {
      const requestKey = JSON.stringify([
        body.addressId,
        body.paymentMethod,
        body.couponCode,
        body.notes,
        body.successUrl,
        body.cancelUrl,
      ]);
      const pending = pendingCheckout.current;
      const canReuseOrder = pending && pending.requestKey === requestKey;

      let orderId: string;
      let checkoutUrl: string | undefined;
      if (canReuseOrder) {
        orderId = pending.orderId;
      } else {
        const response = await createOrderAction(body);
        if (!response.success) throw new Error(response.message);

        orderId = response.payload.order.id;
        checkoutUrl = response.payload.checkout?.checkoutUrl;
        await queryClient.invalidateQueries({ queryKey: cartQueryKey });
      }

      if (body.paymentMethod === "CASH_ON_DELIVERY") {
        return {
          paymentMethod: body.paymentMethod,
          orderId,
          checkoutUrl: null,
        };
      }

      if (!checkoutUrl) {
        pendingCheckout.current = { requestKey, orderId };
        const session = await createCheckoutSessionAction({
          orderId,
        });
        if (!session.success) throw new Error(session.message);
        checkoutUrl = session.payload.checkoutUrl;
      }

      if (!checkoutUrl) throw new Error("SOMETHING_WENT_WRONG");

      pendingCheckout.current = null;
      return {
        paymentMethod: body.paymentMethod,
        orderId,
        checkoutUrl,
      };
    },
    onError: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });
}
