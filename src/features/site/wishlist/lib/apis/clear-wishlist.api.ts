import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function clearWishlist(accessToken: string) {
  await apiFetch<void>("/wishlist", {
    method: "DELETE",
    auth: accessToken,
    cache: "no-store",
  });
}
