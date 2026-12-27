"use client";

import { useTranslations } from "next-intl";

import { useAddProduct } from "../hooks/use-add-product";
import type { TProductSelectState } from "../lib/types/product-form.types";
import { ProductForm } from "./product-form";

interface AddProductFormProps {
  categories: TProductSelectState;
  occasions: TProductSelectState;
}

export function AddProductForm({ categories, occasions }: AddProductFormProps) {
  const t = useTranslations("Dashboard");
  const { isPending, addProduct } = useAddProduct();

  return (
    <ProductForm
      mode="add"
      categories={categories}
      occasions={occasions}
      isPending={isPending}
      submitLabel={t("add-product")}
      pendingLabel={t("saving-product")}
      onSubmit={addProduct}
    />
  );
}
