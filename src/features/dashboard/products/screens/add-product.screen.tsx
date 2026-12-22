import { getTranslations } from "next-intl/server";

import { getCategories } from "@/shared/lib/apis/categories.api";
import { getOccasions } from "@/shared/lib/apis/occasions.api";

import { AddProductForm } from "../components/add-product-form";
import { PRODUCT_OPTIONS_PAGE_SIZE } from "../lib/constants/product.constant";
import type { TProductSelectState } from "../lib/types/product-form.types";

interface TProductSelectSource {
  id: string;
  title: string;
}

interface TProductSelectMapping {
  getValue: (item: TProductSelectSource) => string;
  getLabel: (item: TProductSelectSource) => string;
}

const PRODUCT_SELECT_MAPPING: TProductSelectMapping = {
  getValue: (item) => item.id,
  getLabel: (item) => item.title,
};

function mapProductSelectState(
  result: PromiseSettledResult<{
    payload: { data: TProductSelectSource[] };
  }>,
  mapping: TProductSelectMapping,
): TProductSelectState {
  if (result.status === "rejected") {
    return { status: "error", options: [] };
  }

  const { data } = result.value.payload;
  if (data.length === 0) {
    return { status: "empty", options: [] };
  }

  return {
    status: "loaded",
    options: data.map((item) => ({
      value: mapping.getValue(item),
      label: mapping.getLabel(item),
    })),
  };
}

export async function AddProductScreen() {
  const [categoriesResult, occasionsResult] = await Promise.allSettled([
    getCategories({ page: 1, limit: PRODUCT_OPTIONS_PAGE_SIZE }),
    getOccasions({ page: 1, limit: PRODUCT_OPTIONS_PAGE_SIZE }),
  ]);
  const t = await getTranslations("Dashboard");

  const categories = mapProductSelectState(
    categoriesResult,
    PRODUCT_SELECT_MAPPING,
  );
  const occasions = mapProductSelectState(
    occasionsResult,
    PRODUCT_SELECT_MAPPING,
  );

  return (
    <div className="flex w-full flex-col gap-6">
      <h1 className="text-2xl font-semibold">{t("add-new-product")}</h1>
      <AddProductForm categories={categories} occasions={occasions} />
    </div>
  );
}
