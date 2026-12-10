import { NextResponse } from "next/server";

import { getVapidPublicKey } from "@/features/site/notifications/lib/apis/notifications.api";

export async function GET() {
  try {
    return NextResponse.json({ publicKey: await getVapidPublicKey() });
  } catch {
    return NextResponse.json({ publicKey: null }, { status: 502 });
  }
}
