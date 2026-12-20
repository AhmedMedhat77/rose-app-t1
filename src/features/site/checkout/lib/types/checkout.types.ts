import z from "zod";
import { createCheckoutSchema } from "../schemas/checkout.schema";

export interface ICheckoutStepProps {
  onNext: () => void;
  onBack: () => void;
}

export type ICheckoutFormValues = z.infer<
  ReturnType<typeof createCheckoutSchema>
>;
