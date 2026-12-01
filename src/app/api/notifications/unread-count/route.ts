import { NextResponse } from "next/server";

import { getUnreadCountApi } from "@/features/notifications/lib/server/get-unread-count.api";

export async function GET() {
  try {
    const result = await getUnreadCountApi();
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch unread count.";

    return NextResponse.json({ message }, { status: 500 });
  }
}
