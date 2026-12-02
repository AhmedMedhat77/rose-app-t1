import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type {
  INotificationsParams,
  INotificationsPayload,
} from "../types/notification";

export async function getNotificationsApi(params: INotificationsParams = {}) {
  const result = await apiFetch<INotificationsPayload>("/notifications", {
    auth: true,
    query: { ...params },
    cache: "no-store",
  });

  return result.payload;
}
