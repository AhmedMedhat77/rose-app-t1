import "server-only";

import { apiFetch, type ApiFetchOptions } from "@/shared/lib/apis/fetch.api";

import type {
  IAddToCartPayload,
  ICartResponse,
} from "@/shared/lib/types/cart.types";

async function cartRequest<T>(path: string, options?: ApiFetchOptions) {
  const result = await apiFetch<T>(path, {
    ...options,
    auth: true,
    cache: "no-store",
  });
  return result.payload;
}

export function getCartApi() {
  return cartRequest<ICartResponse>("/cart");
}

export function addCartItemMutation(body: IAddToCartPayload) {
  return cartRequest<string>("/cart", { method: "POST", body });
}

export function clearCartMutation() {
  return cartRequest<string>("/cart", { method: "DELETE" });
}

export function removeCartItemMutation(cartItemId: string) {
  return cartRequest<string>(`/cart/${encodeURIComponent(cartItemId)}`, {
    method: "DELETE",
  });
}

export function updateCartItemMutation(cartItemId: string, quantity: number) {
  return cartRequest<string>(`/cart/${encodeURIComponent(cartItemId)}`, {
    method: "PATCH",
    body: { quantity },
  });
}
