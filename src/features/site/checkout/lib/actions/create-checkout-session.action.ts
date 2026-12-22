"use server";

import { createCheckoutSession } from "../apis/payments.api";
import { checkoutSessionSchema } from "../schemas/order.schema";

export async function createCheckoutSessionAction(body: unknown) {
  const validation = checkoutSessionSchema.safeParse(body);
  if (!validation.success)
    return { success: false, message: "INVALID_DATA" } as const;

  try {
    const response = await createCheckoutSession(validation.data);
    return { success: true, payload: response.payload } as const;
  } catch {
    return { success: false, message: "SOMETHING_WENT_WRONG" } as const;
  }
}
