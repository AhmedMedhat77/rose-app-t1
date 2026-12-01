import "server-only";

import type { IUnreadCountPayload } from "../types/notification";
import { notificationsRequest } from "./notifications-request";

export async function getUnreadCountApi(): Promise<IUnreadCountPayload> {
  const { status, body } =
    await notificationsRequest<IUnreadCountPayload>("/unread-count");

  if (status < 200 || status >= 300 || !body.status) {
    throw new Error(body.message || "Unable to fetch unread count.");
  }

  return body.payload;
}
