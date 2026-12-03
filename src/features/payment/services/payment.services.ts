import type {
  ICreateCheckoutSessionPayload,
  ICheckoutSessionResponse,
  IVerifyCheckoutSessionResponse,
} from "@/features/checkout/types/checkout.types";

import type { ISuccessResponse } from "@/shared/lib/types/api";

export async function createCheckoutSession(
  payload: ICreateCheckoutSessionPayload,
) {
  const response = await fetch(`/api/payments/checkout-session`, {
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
