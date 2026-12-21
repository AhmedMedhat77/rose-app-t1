"use server";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import {
  ICheckoutSessionResponse,
  ICreateCheckoutSessionPayload,
} from "@/features/site/checkout/lib/types/checkout.types";

export async function createCheckoutSessionAction(
  body: ICreateCheckoutSessionPayload,
) {
  return apiFetch<ICheckoutSessionResponse>("/payments/checkout-session", {
    method: "POST",
    auth: true,
    body,
    cache: "no-store",
  });
}
