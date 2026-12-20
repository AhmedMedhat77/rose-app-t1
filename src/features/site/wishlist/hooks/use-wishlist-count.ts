"use client";

import { useSession } from "next-auth/react";

import { useGuestWishlist } from "./use-guest-wishlist";
import { useWishlist } from "./use-wishlist";

export function useWishlistCount() {
  const { status } = useSession();
  const user = useWishlist();
  const guest = useGuestWishlist();

  if (status === "authenticated") {
    return {
      count: user.count,
      isLoading: user.isLoading,
      isError: user.isError,
      refetch: user.refetch,
    };
  }

  if (status === "unauthenticated") {
    return {
      count: guest.count,
      isLoading: false,
      isError: false,
      refetch: async () => undefined,
    };
  }

  return {
    count: 0,
    isLoading: true,
    isError: false,
    refetch: async () => undefined,
  };
}
