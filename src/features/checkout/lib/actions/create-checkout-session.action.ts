"use server";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import type {
  ICreateCheckoutSessionPayload,
  ICheckoutSessionResponse,
} from "../../types/checkout.types";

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
