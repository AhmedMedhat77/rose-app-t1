import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { IPushSubscriptionBody } from "../types/notification";

export async function subscribePushApi(subscription: IPushSubscriptionBody) {
  return apiFetch<void>("/notifications/subscriptions", {
    method: "POST",
    auth: true,
    body: subscription,
  });
}
