import type { ISuccessResponse } from "@/shared/lib/types/api";
import type { ICreateOrderResponse } from "../types/type";
import type { ICheckoutFormValues } from "@/features/checkout/types/checkout.types";

type ICreateOrderPayload = Pick<
  ICheckoutFormValues,
  "addressId" | "paymentMethod"
>;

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
    throw new Error(data.message || "Failed to create order");
  }

  return data;
}
