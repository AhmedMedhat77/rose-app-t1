import "server-only";

import {
  apiFetch,
  ApiError,
  type ApiFetchOptions,
} from "@/shared/lib/apis/fetch.api";
import type {
  IProduct,
  IProductListParams,
} from "@/features/site/products/types/product";
import type { IPaginatedPayload } from "@/shared/lib/types/api";
import { PRODUCTS_TAG } from "../constants/tags.constant";
import { cache } from "react";

export async function getProductById<T extends IProduct = IProduct>(
  id: string,
  options?: ApiFetchOptions,
): Promise<T | null> {
  try {
    const { payload } = await apiFetch<{ product: T }>(
      `/products/${encodeURIComponent(id)}`,
      options,
    );
    return payload?.product ?? null;
  } catch (error) {
    if (error instanceof ApiError && error.code === 404) return null;
    throw error;
  }
}

export async function getProducts(
  query: NonNullable<ApiFetchOptions["query"]>,
  options?: ApiFetchOptions,
) {
  return apiFetch<IPaginatedPayload<IProduct>>("/products", {
    ...options,
    next: {
      ...options?.next,
      tags: [...(options?.next?.tags ?? []), PRODUCTS_TAG],
    },
    query,
  });
}

function toProductsQuery(
  params: IProductListParams,
): NonNullable<ApiFetchOptions["query"]> {
  return {
    page: params.page,
    limit: params.limit,
    categoryId: params.category,
    occasionId: params.occasion,
    minRating: params.rating,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    search: params.search,
  };
}

export async function getProductsPage(
  params: IProductListParams = {},
  options?: ApiFetchOptions,
): Promise<IPaginatedPayload<IProduct>> {
  const response = await apiFetch<IPaginatedPayload<IProduct>>("/products", {
    ...options,
    next: {
      ...options?.next,
      tags: [...(options?.next?.tags ?? []), PRODUCTS_TAG],
    },
    query: toProductsQuery(params),
  });

  return response.payload;
}

export const getCachedProductsPage = cache(
  async (page: number, limit: number, search?: string) => {
    return getProductsPage({
      page,
      limit,
      search,
    });
  },
);

export async function deleteProduct(
  accessToken: string,
  id: string,
): Promise<void> {
  await apiFetch<unknown>(`/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: accessToken,
  });
}
