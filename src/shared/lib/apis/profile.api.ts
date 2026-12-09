import "server-only";

import type { UserProfile } from "@/shared/lib/types/profile.types";

import { ApiError, apiFetch } from "./fetch.api";

const PROFILE_TAG_PREFIX = "profile";

export function profileCacheTag(userId: string) {
  return `${PROFILE_TAG_PREFIX}:${userId}`;
}

export async function getProfile(
  userId: string,
  accessToken?: string,
): Promise<UserProfile> {
  const result = await apiFetch<{ user: UserProfile }>("/users/profile", {
    auth: accessToken ?? true,
    next: { tags: [profileCacheTag(userId)] },
  });

  if (!result.payload?.user) {
    throw new ApiError(500, "Failed to load profile");
  }

  return result.payload.user;
}
