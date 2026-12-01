import "server-only";

import type { IVapidKeyPayload } from "../types/notification";
import { notificationsRequest } from "./notifications-request";

export async function getVapidPublicKeyApi(): Promise<IVapidKeyPayload> {
  const { status, body } =
    await notificationsRequest<IVapidKeyPayload>("/vapid-public-key");

  if (status < 200 || status >= 300 || !body.status) {
    throw new Error(body.message || "Push notifications are not available.");
  }

  return body.payload;
}
