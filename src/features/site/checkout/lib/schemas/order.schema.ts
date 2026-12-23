import { z } from "zod";

import { PAYMENT_METHODS } from "@/shared/lib/types/payment.types";

export const createOrderSchema = z.object({
  addressId: z.string().min(1),
  paymentMethod: z.enum(PAYMENT_METHODS),
  couponCode: z.string().optional(),
  notes: z.string().optional(),
  successUrl: z.url({ protocol: /^https?$/ }).optional(),
  cancelUrl: z.url({ protocol: /^https?$/ }).optional(),
});

export const checkoutSessionSchema = z.object({
  orderId: z.string().min(1),
});

export const verifyCheckoutSessionSchema = z.string().trim().min(1);
