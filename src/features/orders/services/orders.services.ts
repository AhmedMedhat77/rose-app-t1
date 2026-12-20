import type { ISuccessResponse } from "@/shared/lib/types/api";
import { ICreateOrderPayload, ICreateOrderResponse } from "../types/type";

export async function createOrder(payload: ICreateOrderPayload) {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: ISuccessResponse<ICreateOrderResponse> = await response.json();

  if (!response.ok) {
    throw new Error(
      "message" in data ? data.message : "Failed to create order",
    );
  }

  return data;
}
