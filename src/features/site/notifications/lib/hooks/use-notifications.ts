import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import type {
  INotificationsParams,
  INotificationsPayload,
  IUnreadCountPayload,
} from "../types/notification";

export const NOTIFICATIONS_KEY = ["notifications"] as const;

async function readJson<T>(response: Response, fallback: string): Promise<T> {
  const data = await response.json().catch(() => undefined);

  if (!response.ok) throw new Error(data?.message || fallback);
  return data as T;
}

export function useUnreadCount() {
  const { status } = useSession();

  return useQuery({
    queryKey: [...NOTIFICATIONS_KEY, "unread-count"],
    queryFn: async () => {
      const response = await fetch("/api/notifications/unread-count");
      const result = await readJson<IUnreadCountPayload>(
        response,
        "Unable to fetch unread count",
      );

      return result.unreadCount;
    },
    refetchInterval: 60_000,
    enabled: status === "authenticated",
  });
}

export function useNotificationsList(
  enabled: boolean,
  params: INotificationsParams = {},
) {
  const { status } = useSession();

  return useQuery({
    queryKey: [...NOTIFICATIONS_KEY, "list", params],
    queryFn: async () => {
      const query = new URLSearchParams();

      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") query.set(key, String(value));
      });

      const qs = query.toString();
      const response = await fetch(`/api/notifications${qs ? `?${qs}` : ""}`);

      return readJson<INotificationsPayload>(
        response,
        "Unable to fetch notifications",
      );
    },
    enabled: enabled && status === "authenticated",
  });
}
