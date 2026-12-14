import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import { IAdminStatistics } from "../types/statistics.types";
import { TStatisticsQuery } from "../schemas/statistics.schema";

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
