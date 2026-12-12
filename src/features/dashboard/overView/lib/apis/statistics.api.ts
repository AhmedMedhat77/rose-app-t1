import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import type { ISuccessResponse } from "@/shared/lib/types/api";

import type { TStatisticsQuery } from "../schemas/statistics.schema";
import type { IAdminStatistics } from "../types/statistics.types";

export async function getAdminStatistics(
  params: TStatisticsQuery,
): Promise<ISuccessResponse<IAdminStatistics>> {
  return apiFetch<IAdminStatistics>("/admin/statistics", {
    auth: true,
    cache: "no-store",
    query: params,
  });
}
