"use server";

import { addCartItemMutation } from "../lib/apis/cart.api";

import type { IAddToCartPayload } from "../types/cart.types";

export async function addCartItemAction(payload: IAddToCartPayload) {
  return addCartItemMutation(payload);
}
