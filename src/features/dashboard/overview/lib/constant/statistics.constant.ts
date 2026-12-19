import type { TStatisticsQuery } from "../schemas/statistics.schema";

// Statistics Constants
export const INITIAL_TOP_PRODUCTS_LIMIT = 10;
export const MAX_TOP_PRODUCTS_LIMIT = 50;
export const TOP_PRODUCTS_STEP = 10;
export const INITIAL_LOW_STOCK_LIMIT = 20;
export const MAX_LOW_STOCK_LIMIT = 100;
export const LOW_STOCK_STEP = 20;
export const LOW_STOCK_THRESHOLD = 20;

export const DEFAULT_STATISTICS_PARAMS: TStatisticsQuery = {
  revenuePeriod: "monthly",
  lowStockThreshold: LOW_STOCK_THRESHOLD,
  topProductsLimit: INITIAL_TOP_PRODUCTS_LIMIT,
  lowStockLimit: INITIAL_LOW_STOCK_LIMIT,
};
export const STATISTICS_STALE_TIME_MS = 60_000;

// Low Stock Constants
export const LOW_STOCK_DANGER_LIMIT = 5;
