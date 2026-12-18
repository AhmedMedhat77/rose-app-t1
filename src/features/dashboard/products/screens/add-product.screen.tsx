import { getTranslations } from "next-intl/server";

import { getCategories } from "@/shared/lib/apis/categories.api";
import { getOccasions } from "@/shared/lib/apis/occasions.api";

import { AddProductForm } from "../components/add-product-form";
import { PRODUCT_OPTIONS_PAGE_SIZE } from "../lib/constants/product.constant";
import type { TProductSelectState } from "../lib/types/product.types";

export async function AddProductScreen() {
  const [categoriesResult, occasionsResult] = await Promise.allSettled([
    getCategories({ page: 1, limit: PRODUCT_OPTIONS_PAGE_SIZE }),
    getOccasions({ page: 1, limit: PRODUCT_OPTIONS_PAGE_SIZE }),
  ]);
  const t = await getTranslations("Dashboard");

  const categories: TProductSelectState =
    categoriesResult.status === "rejected"
      ? { status: "error", options: [] }
      : categoriesResult.value.payload.data.length === 0
        ? { status: "empty", options: [] }
        : {
            status: "loaded",
            options: categoriesResult.value.payload.data.map((item) => ({
              value: item.id,
              label: item.title,
            })),
          };

  const occasions: TProductSelectState =
    occasionsResult.status === "rejected"
      ? { status: "error", options: [] }
      : occasionsResult.value.payload.data.length === 0
        ? { status: "empty", options: [] }
        : {
            status: "loaded",
            options: occasionsResult.value.payload.data.map((item) => ({
              value: item.id,
              label: item.title,
            })),
          };

  return (
    <div className="flex w-full flex-col gap-6">
      <h1 className="text-2xl font-semibold">{t("add-new-product")}</h1>
      <AddProductForm categories={categories} occasions={occasions} />
    </div>
  );
}
