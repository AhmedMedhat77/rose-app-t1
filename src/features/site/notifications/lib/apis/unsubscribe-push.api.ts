import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function unsubscribePushApi(endpoint: string) {
  return apiFetch<void>("/notifications/subscriptions", {
    method: "DELETE",
    auth: true,
    body: { endpoint },
  });
}
