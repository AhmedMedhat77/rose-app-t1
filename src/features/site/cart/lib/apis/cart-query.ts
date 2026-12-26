import type { ICartResponse } from "@/shared/lib/types/cart.types";

export async function fetchCart(signal?: AbortSignal): Promise<ICartResponse> {
  const response = await fetch("/api/cart", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    signal,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to fetch cart.");
  }

  return result;
}
