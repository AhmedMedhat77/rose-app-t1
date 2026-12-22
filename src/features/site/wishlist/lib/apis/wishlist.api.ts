import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { WishlistItem } from "../types/wishlist.types";

export async function getWishlist(
  accessToken: string,
): Promise<WishlistItem[]> {
  const result = await apiFetch<{ wishlistItems: WishlistItem[] }>(
    "/wishlist",
    {
      auth: accessToken,
      cache: "no-store",
    },
  );
  return result.payload.wishlistItems;
}

export async function addToWishlist(
  accessToken: string,
  productId: string,
): Promise<WishlistItem> {
  const result = await apiFetch<{ wishlistItem: WishlistItem }>("/wishlist", {
    method: "POST",
    auth: accessToken,
    cache: "no-store",
    body: { productId },
  });
  return result.payload.wishlistItem;
}

export async function removeWishlistItem(accessToken: string, itemId: string) {
  await apiFetch<void>(`/wishlist/${encodeURIComponent(itemId)}`, {
    method: "DELETE",
    auth: accessToken,
    cache: "no-store",
  });
}

export async function clearWishlist(accessToken: string) {
  await apiFetch<void>("/wishlist", {
    method: "DELETE",
    auth: accessToken,
    cache: "no-store",
  });
}
