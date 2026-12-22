import { TStatisticsQuery } from "../schemas/statistics.schema";

export const overviewKeys = {
  all: ["overview"] as const,

  statistics: (params: TStatisticsQuery) =>
    [...overviewKeys.all, "statistics", params] as const,
};
