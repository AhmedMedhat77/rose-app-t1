import z from "zod";
import { createCheckoutSchema } from "../schemas/checkout.schema";

export type PaymentMethod = "CASH_ON_DELIVERY" | "CREDIT_CARD";

export interface ICheckoutStepProps {
  onNext: () => void;
  onBack: () => void;
}

export type ICheckoutFormValues = z.infer<
  ReturnType<typeof createCheckoutSchema>
>;
