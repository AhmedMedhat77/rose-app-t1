import { NextResponse } from "next/server";

import { getVapidPublicKeyApi } from "@/features/notifications/lib/server/get-vapid-public-key.api";

export async function GET() {
  try {
    const result = await getVapidPublicKeyApi();
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Push notifications are not available.";

    return NextResponse.json({ message }, { status: 500 });
  }
}
