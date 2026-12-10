"use server";

import { clearCartMutation } from "../lib/apis/cart.api";

export async function clearCartAction() {
  return clearCartMutation();
}
