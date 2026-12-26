import { getCategories } from "@/shared/lib/apis/categories.api";
import { getOccasions } from "@/shared/lib/apis/occasions.api";

import { PRODUCT_OPTIONS_PAGE_SIZE } from "../constants/product.constant";
import type { TProductSelectState } from "../types/product-form.types";

type TOptionsResult = PromiseSettledResult<{
  payload: { data: { id: string; title: string }[] };
}>;

function toSelectState(result: TOptionsResult): TProductSelectState {
  if (result.status === "rejected") return { status: "error", options: [] };

  const items = result.value.payload.data;
  if (items.length === 0) return { status: "empty", options: [] };

  return {
    status: "loaded",
    options: items.map((item) => ({ value: item.id, label: item.title })),
  };
}

export async function getProductSelectStates(): Promise<{
  categories: TProductSelectState;
  occasions: TProductSelectState;
}> {
  const [categoriesResult, occasionsResult] = await Promise.allSettled([
    getCategories({ page: 1, limit: PRODUCT_OPTIONS_PAGE_SIZE }),
    getOccasions({ page: 1, limit: PRODUCT_OPTIONS_PAGE_SIZE }),
  ]);

  return {
    categories: toSelectState(categoriesResult),
    occasions: toSelectState(occasionsResult),
  };
}
