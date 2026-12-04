import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function markNotificationReadApi(id: string) {
  return apiFetch<void>(`/notifications/${encodeURIComponent(id)}`, {
    method: "PATCH",
    auth: true,
    body: { isRead: true },
  });
}
