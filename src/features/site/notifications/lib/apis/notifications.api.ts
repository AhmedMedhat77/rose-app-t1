import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

const baseUrl =
  process.env.NOTIFICATIONS_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "https://rose-app.elevate-bootcamp.cloud";

function normalizeNotificationResponse(payload: unknown, code: number) {
  return { status: true, code, payload };
}

export async function saveSubscription(body: PushSubscriptionJSON) {
  await apiFetch<void>("/api/notifications/subscriptions", {
    baseUrl,
    method: "POST",
    body,
    normalizeSuccess: normalizeNotificationResponse,
  });
}

export async function deleteSubscription(endpoint: string) {
  await apiFetch<void>("/api/notifications/subscriptions", {
    baseUrl,
    method: "DELETE",
    body: { endpoint },
    normalizeSuccess: normalizeNotificationResponse,
  });
}
