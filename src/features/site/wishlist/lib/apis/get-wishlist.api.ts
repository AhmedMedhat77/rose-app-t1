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
