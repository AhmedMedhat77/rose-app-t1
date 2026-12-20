import "server-only";

import { ApiError, apiFetch } from "./fetch.api";

/** Returns the temporary image URL used by subsequent mutations. */
export async function uploadImage(
  file: File,
  accessToken: string,
  missingUrlMessage: string,
): Promise<string> {
  const body = new FormData();
  body.append("image", file);

  const { payload } = await apiFetch<{ url: string }>("/upload", {
    method: "POST",
    auth: accessToken,
    body,
  });

  if (!payload?.url) {
    throw new ApiError(500, missingUrlMessage);
  }

  return payload.url;
}
