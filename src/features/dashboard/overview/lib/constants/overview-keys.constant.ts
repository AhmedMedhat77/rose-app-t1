import { DASHBOARD_QUERY_KEYS } from "../../../lib/constants/dashboard-query-keys.constant";
import { TStatisticsQuery } from "../schemas/statistics.schema";

export const overviewKeys = {
  all: DASHBOARD_QUERY_KEYS.overview,

  statistics: (params: TStatisticsQuery) =>
    [...overviewKeys.all, "statistics", params] as const,
};
