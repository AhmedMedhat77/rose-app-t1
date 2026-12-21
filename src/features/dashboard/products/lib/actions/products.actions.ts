"use server";

import type { IProductListParams } from "@/features/site/products/types/product";
import { getProductsPage } from "@/shared/lib/apis/products.api";

export async function getProductsAction(params: IProductListParams = {}) {
  return getProductsPage(params);
}
