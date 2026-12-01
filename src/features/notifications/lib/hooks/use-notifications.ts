import { useQuery } from "@tanstack/react-query";

import { getNotifications, getUnreadCount } from "../apis/notifications.api";
import type { INotificationsParams } from "../types/notification";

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
