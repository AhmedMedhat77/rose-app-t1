export const PAYMENT_METHODS = ["CASH_ON_DELIVERY", "CREDIT_CARD"] as const;

export type TPaymentMethod = (typeof PAYMENT_METHODS)[number];
