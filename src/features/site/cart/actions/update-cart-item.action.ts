"use server";

import { updateCartItemMutation } from "../lib/apis/cart.api";

export async function updateCartItemAction(
  cartItemId: string,
  quantity: number,
) {
  return updateCartItemMutation(cartItemId, quantity);
}
