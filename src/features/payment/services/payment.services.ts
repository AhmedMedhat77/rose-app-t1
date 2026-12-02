import {
  ICreateCheckoutSessionPayload,
  ICreateCheckoutSessionResponse,
} from "../types/type";

export async function createCheckoutSession(
  payload: ICreateCheckoutSessionPayload,
): Promise<ICreateCheckoutSessionResponse> {
  const response = await fetch("/api/checkout-session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: ICreateCheckoutSessionResponse = await response.json();

  if (!response.ok || !data.status) {
    throw new Error("Failed to create checkout session");
  }

  return data;
}
