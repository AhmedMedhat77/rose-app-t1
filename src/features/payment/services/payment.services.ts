import type { ISuccessResponse } from "@/shared/lib/types/api";
import { ICreateCheckoutSessionPayload } from "../types/type";
import {
  ICheckoutSessionResponse,
  IVerifyCheckoutSessionResponse,
} from "@/features/site/checkout/lib/types/checkout.types";

export async function createCheckoutSession(
  payload: ICreateCheckoutSessionPayload,
) {
  const response = await fetch(`/api/checkout-session`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: ISuccessResponse<ICheckoutSessionResponse> =
    await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create checkout session");
  }

  return data;
}

export async function verifyCheckoutSession(sessionId: string) {
  const response = await fetch(
    `/api/checkout-session?session_id=${encodeURIComponent(sessionId)}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );

  const data: ISuccessResponse<IVerifyCheckoutSessionResponse> =
    await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to verify payment");
  }

  return data;
}
