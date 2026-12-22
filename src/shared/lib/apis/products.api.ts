import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";
import {
  apiFetch,
  ApiError,
  type ApiFetchOptions,
} from "@/shared/lib/apis/fetch.api";
import type {
  IProduct,
  IProductOverview,
  TAddProductPayload,
  TUpdateProductPayload,
} from "@/shared/lib/types/product";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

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
export async function updateProduct(
  id: string,
  payload: TUpdateProductPayload,
  accessToken: string,
): Promise<IProduct> {
  const { payload: responsePayload } = await apiFetch<{ product: IProduct }>(
    `/products/${encodeURIComponent(id)}`,
    { method: "PATCH", auth: accessToken, body: payload },
  );

  if (!responsePayload?.product) {
    throw new ApiError(500, "Product was updated without a response");
  }
  return responsePayload.product;
}

export async function getProducts(
  query: NonNullable<ApiFetchOptions["query"]>,
  options?: ApiFetchOptions,
) {
  return apiFetch<IPaginatedPayload<IProduct>>("/products", {
    ...options,
    query,
  });
}

/**
 * Server copy of the product for metadata, JSON-LD and the first paint.
 * `null` means the product does not exist. A failed request throws.
 */
export async function getProductOverview(id: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG, `${PRODUCTS_TAG}:${id}`);

  return getProductById<IProductOverview>(id);
}
export async function uploadProductImage(
  file: File,
  accessToken: string,
): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const { payload } = await apiFetch<{ url: string }>("/upload", {
    method: "POST",
    auth: accessToken,
    body: formData,
  });

  if (!payload?.url) {
    throw new ApiError(500, "Failed to upload product image");
  }

  return payload.url;
}

export async function addProduct(
  payload: TAddProductPayload,
  accessToken: string,
): Promise<IProduct> {
  const { payload: responsePayload } = await apiFetch<{ product: IProduct }>(
    "/products",
    {
      method: "POST",
      auth: accessToken,
      body: payload,
    },
  );

  if (!responsePayload?.product) {
    throw new ApiError(500, "Product was created without a response");
  }

  return responsePayload.product;
}
