import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { TStatisticsQuery } from "../schemas/statistics.schema";
import type { IAdminStatistics } from "../types/statistics.types";

export async function getAdminStatistics(params: TStatisticsQuery) {
  return apiFetch<IAdminStatistics>("/admin/statistics", {
    query: {
      revenuePeriod: params.revenuePeriod,
      lowStockThreshold: params.lowStockThreshold,
      topProductsLimit: params.topProductsLimit,
      lowStockLimit: params.lowStockLimit,
    },
    auth: true,
  });
}
