import { NextRequest, NextResponse } from "next/server";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";
import { statisticsQuerySchema } from "@/features/dashboard/overView/lib/schemas/statistics.schema";
import { IAdminStatistics } from "@/features/dashboard/overView/lib/types/statistics.types";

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

export async function GET(request: NextRequest) {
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
    const searchParams = new URLSearchParams();

    Object.entries(validation.data).forEach(([key, value]) => {
      searchParams.set(key, String(value));
    });

    const response = await apiFetch<IAdminStatistics>(
      `/admin/statistics?${searchParams.toString()}`,
      {
        method: "GET",
        auth: true,
      },
    );

    return NextResponse.json(response);
  } catch (error) {
    return handleApiError(error);
  }
}
