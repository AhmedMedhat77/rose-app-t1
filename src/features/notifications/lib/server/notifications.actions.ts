"use server";

import { clearAllNotificationsApi } from "../apis/clear-all-notifications.api";
import { deleteNotificationApi } from "../apis/delete-notification.api";
import { markAllNotificationsReadApi } from "../apis/mark-all-notifications-read.api";
import { markNotificationReadApi } from "../apis/mark-notification-read.api";
import { subscribePushApi } from "../apis/subscribe-push.api";
import { unsubscribePushApi } from "../apis/unsubscribe-push.api";
import type {
  IPushSubscriptionBody,
  TActionResult,
} from "../types/notification";

async function run(request: () => Promise<unknown>): Promise<TActionResult> {
  try {
    await request();
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    };
  }
}

export async function markNotificationReadAction(id: string) {
  return run(() => markNotificationReadApi(id));
}

export async function markAllNotificationsReadAction() {
  return run(() => markAllNotificationsReadApi());
}

export async function deleteNotificationAction(id: string) {
  return run(() => deleteNotificationApi(id));
}

export async function clearAllNotificationsAction() {
  return run(() => clearAllNotificationsApi());
}

export async function subscribePushAction(subscription: IPushSubscriptionBody) {
  return run(() => subscribePushApi(subscription));
}

export async function unsubscribePushAction(endpoint: string) {
  return run(() => unsubscribePushApi(endpoint));
}
