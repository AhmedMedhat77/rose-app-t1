import type { ISuccessResponse } from "@/shared/lib/types/api";

import type { IVerifyCheckoutSessionResponse } from "../types/payment.types";

export async function fetchPaymentVerification(
  sessionId: string,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ session_id: sessionId });
  const response = await fetch(`/api/checkout-session?${params}`, {
    cache: "no-store",
    signal,
  });
  const result: ISuccessResponse<IVerifyCheckoutSessionResponse> =
    await response.json();

  if (!response.ok || !result.status)
    throw new Error("Unable to verify payment");

  return result.payload;
}
