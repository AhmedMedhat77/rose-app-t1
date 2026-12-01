import type {
  INotificationsParams,
  INotificationsPayload,
  IUnreadCountPayload,
} from "../types/notification";

export async function getNotifications(
  params: INotificationsParams = {},
): Promise<INotificationsPayload> {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });

  const qs = query.toString();
  const response = await fetch(`/api/notifications${qs ? `?${qs}` : ""}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to fetch notifications");
  }

  return result as INotificationsPayload;
}

export async function getUnreadCount(): Promise<number> {
  const response = await fetch("/api/notifications/unread-count");
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to fetch unread count");
  }

  return (result as IUnreadCountPayload).unreadCount;
}
