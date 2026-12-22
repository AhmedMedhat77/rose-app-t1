"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchPaymentVerification } from "../lib/apis/payment-verification-query";
import { paymentVerificationQueryKey } from "../lib/constants/checkout-query.constant";

export function usePaymentVerification(sessionId: string) {
  return useQuery({
    queryKey: paymentVerificationQueryKey(sessionId),
    queryFn: ({ signal }) => fetchPaymentVerification(sessionId, signal),
    enabled: Boolean(sessionId),
  });
}
