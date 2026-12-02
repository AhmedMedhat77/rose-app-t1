import { IApiResponse } from "@/shared/lib/types/api";
import { ICreateOrderPayload, ICreateOrderResponse } from "../types/type";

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

  const result: IApiResponse<ICreateOrderResponse> = await response.json();

  if (!response.ok || !result.status) {
    throw new Error(result.message || "Unable to create order");
  }

  return result.payload;
}
