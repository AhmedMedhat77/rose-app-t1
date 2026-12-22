import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type {
  ICheckoutSessionResponse,
  ICreateCheckoutSessionPayload,
  IVerifyCheckoutSessionResponse,
} from "../types/payment.types";

export function createCheckoutSession(body: ICreateCheckoutSessionPayload) {
  return apiFetch<ICheckoutSessionResponse>("/payments/checkout-session", {
    method: "POST",
    auth: true,
    body,
    cache: "no-store",
  });
}

export function verifyCheckoutSession(sessionId: string) {
  return apiFetch<IVerifyCheckoutSessionResponse>(
    "/payments/checkout-session",
    {
      query: { session_id: sessionId },
      auth: true,
      cache: "no-store",
    },
  );
}
