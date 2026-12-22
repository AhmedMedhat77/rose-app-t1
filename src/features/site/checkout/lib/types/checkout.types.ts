export type PaymentMethod = "CASH_ON_DELIVERY" | "CREDIT_CARD";

export interface ICheckoutFormValues {
  addressId: string;
  paymentMethod: PaymentMethod | null;
}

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

export interface ICheckout {
  checkoutUrl: string;
  sessionId: string;
  expiresAt: string;
  reused: boolean;
}

export interface ICreateOrderResponse {
  order: IOrder;
  checkout: ICheckout | null;
}

export interface IApiResponse<T> {
  status: boolean;
  code: number;
  payload: T;
}

export type ICreateOrderApiResponse = IApiResponse<ICreateOrderResponse>;

export interface ICreateCheckoutSessionPayload {
  orderId: string;
}

export interface ICheckoutSessionResponse {
  checkoutUrl: string;
  sessionId: string;
  expiresAt: string;
  reused: boolean;
}

export interface IVerifyCheckoutSessionResponse {
  sessionId: string;
  paymentStatus: string;
  sessionStatus: string;
  amountTotal: number;
  currency: string;
  order: {
    orderId: string;
    paymentStatus: string;
  };
}

export interface ICheckoutStepProps {
  onNext: () => void;
  onBack: () => void;
}
