export type PaymentMethod = "CASH_ON_DELIVERY" | "CREDIT_CARD";
export interface ICheckoutFormValues {
  addressId: string;
  paymentMethod: PaymentMethod | null;
}

export interface ICheckoutStepProps {
  onNext: () => void;
  onBack: () => void;
}

export interface IAddress {
  id: string;
  title: string;
  isPrimary: boolean;
  city: string;
  street: string;
  phone: string;
  latitude: string;
  longitude: string;
}
