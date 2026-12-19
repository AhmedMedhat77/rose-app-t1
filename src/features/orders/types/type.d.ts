export type PaymentMethod = "CASH_ON_DELIVERY" | "CREDIT_CARD";

export interface ICreateOrderPayload {
  addressId: string;
  paymentMethod: PaymentMethod;
  couponCode?: string;
  notes?: string;
  successUrl?: string;
  cancelUrl?: string;
}

export interface IOrder {
  id: string;
  status: string;
  paymentStatus: string;
}

export interface IOrderCheckout {
  checkoutUrl: string;
  sessionId: string;
  expiresAt: string;
  reused: boolean;
}

export interface ICreateOrderResponse {
  order: IOrder;
  checkout: IOrderCheckout | null;
}
