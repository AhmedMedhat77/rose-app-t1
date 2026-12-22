import type { IProduct } from "@/shared/lib/types/product";
import type { WishlistItem } from "../types/wishlist.types";

export async function fetchWishlist(
  signal?: AbortSignal,
): Promise<WishlistItem[]> {
  const response = await fetch("/api/wishlist", { signal });

  if (!response.ok) {
    throw new Error(`Failed to load wishlist (${response.status})`);
  }

  return response.json();
}

export async function fetchGuestWishlistProducts(
  ids: string[],
  signal?: AbortSignal,
): Promise<IProduct[]> {
  const params = new URLSearchParams({ ids: ids.join(",") });
  const response = await fetch(`/api/wishlist/guest-products?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`);
  }

  return response.json();
}
