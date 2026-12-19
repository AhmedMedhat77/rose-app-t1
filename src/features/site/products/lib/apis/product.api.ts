import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { getProductById } from "@/shared/lib/apis/products.api";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";
import type { IProductOverview } from "@/features/site/products/types/product";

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
