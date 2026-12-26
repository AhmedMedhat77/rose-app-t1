import type { IOrder, IOrderCheckout } from "@/shared/lib/types/order.types";

export interface ICreateCheckoutSessionPayload {
  orderId: string;
}

export type ICheckoutSessionResponse = IOrderCheckout;

export interface IVerifyCheckoutSessionResponse {
  paymentStatus: string;
  order: Pick<IOrder, "paymentStatus">;
}
