import { z } from "zod";

import { PAYMENT_METHODS } from "@/shared/lib/types/payment.types";

type Translate = (key: "addressRequired") => string;

export function createCheckoutSchema(t: Translate) {
  return z.object({
    addressId: z.string().min(1, t("addressRequired")),
    paymentMethod: z.enum(PAYMENT_METHODS).nullable(),
  });
}
