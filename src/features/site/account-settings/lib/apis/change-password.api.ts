import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { ChangePasswordPayload } from "../types/change-password.types";

export async function changePassword(
  accessToken: string,
  body: ChangePasswordPayload,
) {
  const result = await apiFetch<{ token?: unknown } | void>(
    "/users/change-password",
    { method: "POST", auth: accessToken, body },
  );

  const token = result.payload?.token;
  return typeof token === "string" && token ? token : undefined;
}
