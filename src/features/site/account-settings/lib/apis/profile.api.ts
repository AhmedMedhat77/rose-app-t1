import "server-only";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";

import type { UpdateProfilePayload, UserProfile } from "../types/profile.types";

export async function updateProfile(
  accessToken: string,
  payload: UpdateProfilePayload,
): Promise<UserProfile> {
  const result = await apiFetch<{ user: UserProfile }>("/users/profile", {
    method: "PATCH",
    auth: accessToken,
    body: payload,
  });

  if (!result.payload?.user) {
    throw new ApiError(500, "Failed to update profile");
  }

  return result.payload.user;
}

export async function deleteAccount(accessToken: string): Promise<void> {
  await apiFetch<void>("/users/account", {
    method: "DELETE",
    auth: accessToken,
  });
}
