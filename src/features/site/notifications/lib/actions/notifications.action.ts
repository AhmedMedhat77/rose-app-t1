"use server";

import {
  deleteSubscription,
  saveSubscription,
} from "../apis/notifications.api";

function isSubscriptionEndpoint(value: unknown): value is string {
  if (typeof value !== "string") return false;

  return URL.canParse(value) && new URL(value).protocol === "https:";
}

export async function saveSubscriptionAction(
  subscription: PushSubscriptionJSON,
) {
  if (
    !isSubscriptionEndpoint(subscription?.endpoint) ||
    typeof subscription.keys?.p256dh !== "string" ||
    typeof subscription.keys?.auth !== "string"
  ) {
    throw new Error("Invalid push subscription");
  }

  await saveSubscription({
    endpoint: subscription.endpoint,
    expirationTime: subscription.expirationTime,
    keys: {
      p256dh: subscription.keys.p256dh,
      auth: subscription.keys.auth,
    },
  });
}

export async function deleteSubscriptionAction(endpoint: string) {
  if (!isSubscriptionEndpoint(endpoint)) {
    throw new Error("Invalid push subscription endpoint");
  }

  await deleteSubscription(endpoint);
}
