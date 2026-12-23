"use server";

import { removeCartItemMutation } from "../apis/cart.api";

export async function removeCartItemAction(cartItemId: string) {
  return removeCartItemMutation(cartItemId);
}
