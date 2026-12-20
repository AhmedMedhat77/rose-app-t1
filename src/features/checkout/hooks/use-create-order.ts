"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createOrderAction } from "../lib/actions/create-order.action";

import { createCheckoutSessionAction } from "../lib/actions/create-checkout-session.action";
import { ICreateOrderPayload } from "@/features/site/checkout/lib/types/checkout.types";

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body: ICreateOrderPayload) => {
      const response = await createOrderAction(body);

      const { order, checkout } = response.payload;

      // Cash on Delivery
      if (body.paymentMethod === "CASH_ON_DELIVERY") {
        return {
          paymentMethod: body.paymentMethod,
          orderId: order.id,
          checkoutUrl: null,
        };
      }

      // Credit Card - Stripe
      let checkoutUrl = checkout?.checkoutUrl;

      // Create Stripe session if checkout URL is unavailable
      if (!checkoutUrl) {
        const session = await createCheckoutSessionAction({
          orderId: order.id,
        });

        checkoutUrl = session.payload.checkoutUrl;
      }

      if (!checkoutUrl) {
        throw new Error("Unable to create Stripe checkout session");
      }

      return {
        paymentMethod: body.paymentMethod,
        orderId: order.id,
        checkoutUrl,
      };
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },

    onError: (error) => {
      console.error("Create order failed:", error);
    },
  });
}
