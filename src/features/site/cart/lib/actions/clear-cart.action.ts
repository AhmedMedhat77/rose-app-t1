"use server";

import { clearCartMutation } from "../apis/cart.api";

export async function clearCartAction() {
  return clearCartMutation();
}
