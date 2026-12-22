"use client";

import {
  subscribePushAction,
  unsubscribePushAction,
} from "@/features/site/notifications/lib/actions/notifications.actions";
import type {
  IPushSubscriptionBody,
  IVapidKeyPayload,
} from "../types/notification";

export async function getVapidPublicKey(): Promise<string | null> {
  try {
    const response = await fetch("/api/notifications/vapid-public-key", {
      cache: "no-store",
    });
    if (!response.ok) return null;

    const result: IVapidKeyPayload = await response.json();
    return result.publicKey ?? null;
  } catch {
    return null;
  }
}
function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from(rawData, (c) => c.charCodeAt(0));
}

function toSubscriptionBody(
  subscription: PushSubscription,
): IPushSubscriptionBody {
  const { endpoint, keys } = subscription.toJSON();

  if (!endpoint || !keys?.p256dh || !keys?.auth) {
    throw new Error("Invalid push subscription");
  }

  return { endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } };
}

export function isPushSupported() {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export async function enablePush(): Promise<"subscribed" | "denied"> {
  const publicKey = await getVapidPublicKey();
  if (!publicKey) throw new Error("Push is not configured");

  const permission = await Notification.requestPermission();
  if (permission !== "granted") return "denied";

  await navigator.serviceWorker.register("/sw.js");
  const registration = await navigator.serviceWorker.ready;

  const subscription =
    (await registration.pushManager.getSubscription()) ??
    (await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicKey),
    }));

  const result = await subscribePushAction(toSubscriptionBody(subscription));
  if (!result.success) throw new Error(result.message);

  return "subscribed";
}

export async function disablePush() {
  const registration = await navigator.serviceWorker.getRegistration();
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;

  const result = await unsubscribePushAction(subscription.endpoint);
  if (!result.success) throw new Error(result.message);
  await subscription.unsubscribe();
}

export async function hasActiveSubscription() {
  const registration = await navigator.serviceWorker.getRegistration();
  return !!(await registration?.pushManager.getSubscription());
}

export async function syncPushSubscription() {
  if (!isPushSupported() || Notification.permission !== "granted") return;

  const registration = await navigator.serviceWorker.getRegistration();
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;

  await subscribePushAction(toSubscriptionBody(subscription));
}
