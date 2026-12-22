"use server";

import { updateCartItemMutation } from "../apis/cart.api";

export async function updateCartItemAction(
  cartItemId: string,
  quantity: number,
) {
  return updateCartItemMutation(cartItemId, quantity);
}
