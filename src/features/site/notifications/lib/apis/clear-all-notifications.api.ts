import { apiFetch } from "@/shared/lib/apis/fetch.api";

export async function clearAllNotificationsApi() {
  return apiFetch<void>("/notifications/clear-all", {
    method: "DELETE",
    auth: true,
  });
}
