import type { IApiResponse } from "@/shared/lib/types/api";
import type { TStatisticsQuery } from "../schemas/statistics.schema";
import type { IAdminStatistics } from "../types/statistics.types";

export class StatisticsError extends Error {
  constructor(readonly code: number) {
    super("Unable to fetch statistics");
    this.name = "StatisticsError";
  }
}

export async function fetchAdminStatistics(
  params: TStatisticsQuery,
): Promise<IAdminStatistics> {
  const searchParams = new URLSearchParams({
    revenuePeriod: params.revenuePeriod,
    lowStockThreshold: String(params.lowStockThreshold),
    topProductsLimit: String(params.topProductsLimit),
    lowStockLimit: String(params.lowStockLimit),
  });

  const response = await fetch(
    `/api/admin-overview?${searchParams.toString()}`,
  );

  const result: IApiResponse<IAdminStatistics> = await response.json();

  if (!response.ok || !result.status || !result.payload) {
    throw new StatisticsError(response.status);
  }

  return result.payload;
}
