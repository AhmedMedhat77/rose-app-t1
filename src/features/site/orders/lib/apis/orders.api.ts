import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

import type { IOrder } from "../types/order.types";

interface GetOrdersParams {
  page: number;
  limit: number;
}

export async function getOrders({ page, limit }: GetOrdersParams) {
  const result = await apiFetch<IPaginatedPayload<IOrder>>("/orders", {
    auth: true,
    query: { page, limit },
    cache: "no-store",
  });

  return result.payload;
}
