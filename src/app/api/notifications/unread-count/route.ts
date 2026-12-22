import { NextResponse } from "next/server";

import { getUnreadCountApi } from "@/features/site/notifications/lib/apis/get-unread-count.api";
import { ApiError } from "@/shared/lib/apis/fetch.api";

export async function GET() {
  try {
    const result = await getUnreadCountApi();
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch unread count.";
    const status = error instanceof ApiError ? (error.code ?? 500) : 500;

    return NextResponse.json({ message }, { status });
  }
}
