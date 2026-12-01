import type { IVapidKeyPayload } from "../types/notification";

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
