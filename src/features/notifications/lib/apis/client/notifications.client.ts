import {
  INotificationsParams,
  INotificationsPayload,
  IUnreadCountPayload,
  IVapidKeyPayload,
} from "../../types/notification";

async function readJson<T>(response: Response, fallback: string): Promise<T> {
  const data = await response.json().catch(() => undefined);

  if (!response.ok) throw new Error(data?.message || fallback);
  return data as T;
}

export async function getNotifications(
  params: INotificationsParams = {},
): Promise<INotificationsPayload> {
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
}

export async function getUnreadCount(): Promise<number> {
  const response = await fetch("/api/notifications/unread-count");
  const result = await readJson<IUnreadCountPayload>(
    response,
    "Unable to fetch unread count",
  );

  return result.unreadCount;
}

export async function getVapidPublicKey(): Promise<string | null> {
  try {
    const response = await fetch("/api/notifications/vapid-public-key");
    if (!response.ok) return null;

    const result: IVapidKeyPayload = await response.json();
    return result.publicKey ?? null;
  } catch {
    return null;
  }
}
