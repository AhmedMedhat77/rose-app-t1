"use server";

import { removeCartItemMutation } from "../lib/apis/cart.api";

export async function removeCartItemAction(cartItemId: string) {
  return removeCartItemMutation(cartItemId);
}
