import { NextResponse } from "next/server";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getVapidPublicKeyApi } from "@/features/site/notifications/lib/apis/notification-vapid-public-key.api";

export async function GET() {
  try {
    const result = await getVapidPublicKeyApi();
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Push notifications are not available.";
    const status = error instanceof ApiError ? (error.code ?? 500) : 500;

    return NextResponse.json({ message }, { status });
  }
}
