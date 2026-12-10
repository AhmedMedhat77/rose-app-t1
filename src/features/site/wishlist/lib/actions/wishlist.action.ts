"use server";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { addToWishlist } from "../apis/add-to-wishlist.api";
import { clearWishlist } from "../apis/clear-wishlist.api";
import { removeWishlistItem } from "../apis/remove-wishlist-item.api";
import type {
  WishlistActionResult,
  WishlistItem,
} from "../types/wishlist.types";

async function runAuthenticated<T>(
  operation: (accessToken: string) => Promise<T>,
): Promise<WishlistActionResult<T>> {
  const session = await getSessionToken();
  if (!session?.accessToken) {
    return { ok: false, status: 401 };
  }

  try {
    return { ok: true, data: await operation(session.accessToken) };
  } catch (error) {
    const status =
      error instanceof ApiError && error.code >= 400 ? error.code : 500;
    return { ok: false, status };
  }
}

export async function addToWishlistAction(
  productId: string,
): Promise<WishlistActionResult<WishlistItem>> {
  if (!productId) return { ok: false, status: 400 };
  return runAuthenticated((token) => addToWishlist(token, productId));
}

export async function removeWishlistItemAction(
  itemId: string,
): Promise<WishlistActionResult<void>> {
  if (!itemId) return { ok: false, status: 400 };
  return runAuthenticated((token) => removeWishlistItem(token, itemId));
}

export async function clearWishlistAction(): Promise<
  WishlistActionResult<void>
> {
  return runAuthenticated(clearWishlist);
}
