export const WISHLIST_QUERY_KEY = ["wishlist"] as const;
export const GUEST_WISHLIST_STORAGE_KEY = "rose-guest-wishlist";
export const GUEST_WISHLIST_OWNER_STORAGE_KEY = "rose-guest-wishlist-owner";

export const guestWishlistProductsQueryKey = (ids: string[]) =>
  ["wishlist", "guest-products", ids] as const;
