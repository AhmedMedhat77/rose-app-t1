import type { IPaginatedPayload, IApiResponse } from "../types/api";
import type { IProduct } from "../types/product";

interface ProductSearchParams {
  limit: number;
  search?: string;
  categoryId?: string;
}

export async function fetchProductSearch(
  { limit, search, categoryId }: ProductSearchParams,
  signal?: AbortSignal,
): Promise<IProduct[]> {
  const params = new URLSearchParams({ limit: String(limit) });
  if (search) params.set("search", search);
  if (categoryId) params.set("categoryId", categoryId);

  const response = await fetch(`/api/products/search?${params}`, {
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error("Failed to load products");

  const result: IApiResponse<IPaginatedPayload<IProduct>> =
    await response.json();
  if (!result.status) throw new Error("Failed to load products");

  return result.payload.data;
}
