import { z } from "zod";

export const statisticsQuerySchema = z.object({
  revenuePeriod: z.enum(["monthly", "week"]).catch("monthly"),
  lowStockThreshold: z.coerce.number().int().min(0).max(1000).catch(20),
  topProductsLimit: z.coerce.number().int().min(1).max(50).catch(10),
  lowStockLimit: z.coerce.number().int().min(1).max(100).catch(20),
});

export type TStatisticsQuery = z.infer<typeof statisticsQuerySchema>;
