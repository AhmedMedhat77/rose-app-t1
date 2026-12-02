import type { ICreateOrderPayload, ICreateOrderResponse } from "../types/type";

export async function createOrder(
  payload: ICreateOrderPayload,
): Promise<ICreateOrderResponse> {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: ICreateOrderResponse = await response.json();

  if (!response.ok || !data.status) {
    throw new Error("Failed to create order");
  }

  return data;
}
