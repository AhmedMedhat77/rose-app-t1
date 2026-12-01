import "server-only";

import type { INotificationsPayload } from "../types/notification";
import { notificationsRequest } from "./notifications-request";

export async function getNotificationsApi(
  search = "",
): Promise<INotificationsPayload> {
  const { status, body } =
    await notificationsRequest<INotificationsPayload>(search);

  if (status < 200 || status >= 300 || !body.status) {
    throw new Error(body.message || "Unable to fetch notifications.");
  }

  return body.payload;
}
