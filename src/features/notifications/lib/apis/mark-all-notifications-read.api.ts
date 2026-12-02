import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function markAllNotificationsReadApi() {
  return apiFetch<void>("/notifications/mark-all-read", {
    method: "PATCH",
    auth: true,
  });
}
