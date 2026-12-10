import "server-only";

import type { UserProfile } from "@/shared/lib/types/profile.types";

import { ApiError, apiFetch } from "./fetch.api";

export async function getProfile(
  accessToken?: string,
): Promise<UserProfile | null> {
  try {
    const result = await apiFetch<{ user: UserProfile }>("/users/profile", {
      auth: accessToken ?? true,
      cache: "no-store",
    });

    if (!result.payload?.user) {
      throw new ApiError(500, "Failed to load profile");
    }

    return result.payload.user;
  } catch (error) {
    if (error instanceof ApiError && error.code === 404) return null;
    throw error;
  }
}
