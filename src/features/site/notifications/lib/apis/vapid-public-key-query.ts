export async function getVapidPublicKey(): Promise<string | null> {
  const response = await fetch("/api/notifications/vapid-public-key");
  if (!response.ok) throw new Error("Unable to load push configuration");

  const { publicKey } = await response.json();
  return typeof publicKey === "string" ? publicKey : null;
}
