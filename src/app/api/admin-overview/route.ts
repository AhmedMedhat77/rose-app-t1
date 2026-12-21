import { NextRequest, NextResponse } from "next/server";

import { statisticsQuerySchema } from "@/features/dashboard/overview/lib/schemas/statistics.schema";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { ADMIN_ROLES } from "@/shared/lib/constants/role.constant";
import { can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { getAdminStatistics } from "@/features/dashboard/overview/lib/apis/statistics.api";

function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        status: false,
        code: error.code,
        message: error.message,
      },
      { status: error.code ?? 500 },
    );
  }

  return NextResponse.json(
    {
      status: false,
      code: 500,
      message: "Internal server error",
    },
    { status: 500 },
  );
}

function reject(code: 401 | 403, message: string) {
  return NextResponse.json({ status: false, code, message }, { status: code });
}

export async function GET(request: NextRequest) {
  const session = await getSessionToken();
  if (!session?.accessToken) return reject(401, "Unauthorized");
  if (!can(session.role ?? session.user?.role, ADMIN_ROLES)) {
    return reject(403, "Forbidden");
  }

  const validation = statisticsQuerySchema.safeParse(
    Object.fromEntries(request.nextUrl.searchParams),
  );

  if (!validation.success) {
    return NextResponse.json(
      {
        status: false,
        code: 400,
        message: "Invalid statistics parameters",
      },
      { status: 400 },
    );
  }

  try {
    const response = await getAdminStatistics(validation.data);
    return NextResponse.json(response);
  } catch (error) {
    return handleApiError(error);
  }
}
