import { z } from "zod";

type Translate = (key: "addressRequired") => string;

export function createCheckoutSchema(t: Translate) {
  return z.object({
    addressId: z.string().min(1, t("addressRequired")),

    paymentMethod: z
      .enum(["CASH_ON_DELIVERY", "CREDIT_CARD"])
      .optional()
      .refine((value) => value !== undefined),
  });
}
