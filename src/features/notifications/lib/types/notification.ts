export const NOTIFICATION_TYPES = [
  "ORDER",
  "PROMOTION",
  "SYSTEM",
  "REVIEW",
  "OTHER",
] as const;

export type TNotificationType = (typeof NOTIFICATION_TYPES)[number];

export interface INotificationItem {
  id: string;
  userId: string;
  type: TNotificationType;
  title: string;
  message: string;
  isRead: boolean;
  link?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface INotificationsParams {
  page?: number;
  limit?: number;
  type?: TNotificationType;
  isRead?: boolean;
  search?: string;
}

export interface INotificationsPayload {
  data: INotificationItem[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface IUnreadCountPayload {
  unreadCount: number;
}

export interface IVapidKeyPayload {
  publicKey: string;
}

export interface IPushSubscriptionBody {
  endpoint: string;
  keys: { p256dh: string; auth: string };
}

export type TActionResult = { ok: true } | { ok: false; message: string };
