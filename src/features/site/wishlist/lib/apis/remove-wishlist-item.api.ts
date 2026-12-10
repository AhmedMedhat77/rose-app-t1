import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function removeWishlistItem(accessToken: string, itemId: string) {
  await apiFetch<void>(`/wishlist/${encodeURIComponent(itemId)}`, {
    method: "DELETE",
    auth: accessToken,
    cache: "no-store",
  });
}
