import type { z } from "zod";

import type { createCheckoutSchema } from "../schemas/checkout.schema";

export interface ICheckoutStepProps {
  onNext: () => void;
  onBack: () => void;
}

export type ICheckoutFormValues = z.infer<
  ReturnType<typeof createCheckoutSchema>
>;
