import { NextResponse } from "next/server";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getVapidPublicKey } from "@/features/notifications/lib/apis/client/notifications.client";

export async function GET() {
  try {
    const result = await getVapidPublicKey();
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
