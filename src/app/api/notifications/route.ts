import { type NextRequest, NextResponse } from "next/server";

import { getNotificationsApi } from "@/features/site/notifications/lib/apis/get-notifications.api";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { NOTIFICATION_TYPES } from "@/features/site/notifications/lib/types/notification";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const type = sp.get("type");
    const isRead = sp.get("isRead");

    const notifications = await getNotificationsApi({
      page: Number(sp.get("page")) || undefined,
      limit: Number(sp.get("limit")) || undefined,
      type: NOTIFICATION_TYPES.find((item) => item === type),
      isRead: isRead === "true" ? true : isRead === "false" ? false : undefined,
      search: sp.get("search") ?? undefined,
    });

    return NextResponse.json(notifications);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch notifications.";
    const status = error instanceof ApiError ? (error.code ?? 500) : 500;

    return NextResponse.json({ message }, { status });
  }
}
