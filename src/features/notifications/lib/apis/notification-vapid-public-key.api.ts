const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://rose-app.elevate-bootcamp.cloud";

export type VapidPublicKeyResult =
  | { status: "configured"; publicKey: string }
  | { status: "not-configured" }
  | { status: "error" };

export async function getVapidPublicKey(): Promise<VapidPublicKeyResult> {
  try {
    const res = await fetch(`${API_URL}/api/notifications/vapid-public-key`);

    if (res.status === 404) return { status: "not-configured" };
    if (!res.ok) return { status: "error" };

    const data = await res.json();

    if (!data.pushConfigured) return { status: "not-configured" };
    if (typeof data.publicKey !== "string" || data.publicKey.length === 0) {
      return { status: "error" };
    }

    return { status: "configured", publicKey: data.publicKey };
  } catch {
    return { status: "error" };
  }
}
