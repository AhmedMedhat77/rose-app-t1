import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function deleteNotificationApi(id: string) {
  return apiFetch<void>(`/notifications/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: true,
  });
}
