export async function getVapidPublicKey(): Promise<string | null> {
  try {
    const response = await fetch("/api/notifications/vapid-public-key");
    if (!response.ok) return null;

    const { publicKey } = await response.json();
    return typeof publicKey === "string" ? publicKey : null;
  } catch {
    return null;
  }
}
