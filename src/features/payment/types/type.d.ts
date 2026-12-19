export interface ICreateCheckoutSessionPayload {
  orderId: string;
}

export interface ICreateCheckoutSessionResponse {
  status: boolean;
  code: number;
  payload: {
    checkoutUrl: string;
    sessionId: string;
    expiresAt: string;
    reused: boolean;
  };
}
