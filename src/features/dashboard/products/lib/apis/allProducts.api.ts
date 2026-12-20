import type { IPaginatedResponse } from "@/shared/lib/types/api";
import { GetAllProductsParams, IProductTable } from "../types/allProducts";

export async function getAllProducts(
  params: GetAllProductsParams = {},
  signal?: AbortSignal,
): Promise<IPaginatedResponse<IProductTable>> {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const queryString = searchParams.toString();

  const response = await fetch(
    `/api/products/all-product${queryString ? `?${queryString}` : ""}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}
