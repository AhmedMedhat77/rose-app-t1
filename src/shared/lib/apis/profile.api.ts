import "server-only";

import type {
  UpdateProfilePayload,
  UserProfile,
} from "@/shared/lib/types/profile.types";

import { ApiError, apiFetch } from "./fetch.api";

export async function getProfile(accessToken?: string): Promise<UserProfile> {
  const result = await apiFetch<{ user: UserProfile }>("/users/profile", {
    auth: accessToken ?? true,
    cache: "no-store",
  });

  if (!result.payload?.user) {
    throw new ApiError(500, "Failed to load profile");
  }

  return result.payload.user;
}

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
