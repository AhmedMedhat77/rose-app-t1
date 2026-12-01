"use server";

import type { TActionResult } from "../types/notification";
import { notificationsRequest } from "../server/notifications-request";

async function run(
  path: string,
  method: "PATCH" | "POST" | "DELETE",
  body?: unknown,
): Promise<TActionResult> {
  try {
    const { status, body: result } = await notificationsRequest(path, {
      method,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (status < 200 || status >= 300 || !result.status) {
      return { ok: false, message: result.message || "Something went wrong" };
    }

    return { ok: true };
  } catch {
    return { ok: false, message: "Something went wrong" };
  }
}

export async function markNotificationReadAction(id: string) {
  return run(`/${encodeURIComponent(id)}`, "PATCH", { isRead: true });
}

export async function markAllNotificationsReadAction() {
  return run("/mark-all-read", "PATCH");
}

export async function deleteNotificationAction(id: string) {
  return run(`/${encodeURIComponent(id)}`, "DELETE");
}

export async function clearAllNotificationsAction() {
  return run("/clear-all", "DELETE");
}

export async function subscribePushAction(subscription: PushSubscriptionJSON) {
  return run("/subscriptions", "POST", subscription);
}

export async function unsubscribePushAction(endpoint: string) {
  return run("/subscriptions", "DELETE", { endpoint });
}
