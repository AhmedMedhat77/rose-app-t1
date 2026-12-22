import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { IUnreadCountPayload } from "../types/notification";

export async function getUnreadCountApi() {
  const result = await apiFetch<IUnreadCountPayload>(
    "/notifications/unread-count",
    { auth: true, cache: "no-store" },
  );

  return result.payload;
}
