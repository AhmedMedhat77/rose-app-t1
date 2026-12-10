import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { WishlistItem } from "../types/wishlist.types";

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
