"use server";

import { revalidatePath, updateTag } from "next/cache";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { createOrder } from "@/shared/lib/apis/orders.api";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";

import { INSUFFICIENT_STOCK_ERROR_PREFIX } from "../constants/order-errors.constant";
import { createOrderSchema } from "../schemas/order.schema";

export async function createOrderAction(body: unknown) {
  const validation = createOrderSchema.safeParse(body);
  if (!validation.success)
    return { success: false, message: "INVALID_DATA" } as const;

  try {
    const response = await createOrder(validation.data);
    updateTag(PRODUCTS_TAG);
    revalidatePath("/[locale]/(site)/orders", "page");
    return { success: true, payload: response.payload } as const;
  } catch (error) {
    const message =
      error instanceof ApiError &&
      error.message.startsWith(INSUFFICIENT_STOCK_ERROR_PREFIX)
        ? error.message
        : "SOMETHING_WENT_WRONG";

    return { success: false, message } as const;
  }
}
