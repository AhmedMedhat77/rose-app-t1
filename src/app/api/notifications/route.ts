import { type NextRequest, NextResponse } from "next/server";

import { getNotificationsApi } from "@/features/notifications/lib/server/get-notifications.api";

export async function GET(request: NextRequest) {
  try {
    const notifications = await getNotificationsApi(request.nextUrl.search);
    return NextResponse.json(notifications);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch notifications.";

    return NextResponse.json({ message }, { status: 500 });
  }
}
