import { getTranslations } from "next-intl/server";

import { AddProductForm } from "../components/add-product-form";
import { getProductSelectStates } from "../lib/utils/product-select-states.util";

export async function AddProductScreen() {
  const [{ categories, occasions }, t] = await Promise.all([
    getProductSelectStates(),
    getTranslations("Dashboard"),
  ]);

  return (
    <div className="flex w-full flex-col gap-6">
      <h1 className="text-2xl font-semibold">{t("add-new-product")}</h1>
      <AddProductForm categories={categories} occasions={occasions} />
    </div>
  );
}
