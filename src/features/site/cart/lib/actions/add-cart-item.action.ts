"use server";

import { addCartItemMutation } from "../apis/cart.api";

import type { IAddToCartPayload } from "@/shared/lib/types/cart.types";

export async function addCartItemAction(payload: IAddToCartPayload) {
  return addCartItemMutation(payload);
}
