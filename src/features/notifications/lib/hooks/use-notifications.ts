import { useQuery } from "@tanstack/react-query";
import type { INotificationsParams } from "../types/notification";
import {
  getNotifications,
  getUnreadCount,
} from "../apis/client/notifications.client";

export const NOTIFICATIONS_KEY = ["notifications"] as const;

export function useUnreadCount() {
  return useQuery({
    queryKey: [...NOTIFICATIONS_KEY, "unread-count"],
    queryFn: getUnreadCount,
    refetchInterval: 60_000,
  });
}

export function useNotificationsList(
  enabled: boolean,
  params: INotificationsParams = {},
) {
  return useQuery({
    queryKey: [...NOTIFICATIONS_KEY, "list", params],
    queryFn: () => getNotifications(params),
    enabled,
  });
}
