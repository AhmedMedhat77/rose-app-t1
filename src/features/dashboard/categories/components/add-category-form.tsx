"use client";

import { useTranslations } from "next-intl";

import { useAddCategory } from "../hooks/use-add-category";
import { CategoryForm } from "./category-form";

export function AddCategoryForm() {
  const t = useTranslations("Dashboard");

  const { isPending, addCategory } = useAddCategory();

  return (
    <CategoryForm
      mode="add"
      heading={t("add-category")}
      isPending={isPending}
      onSubmit={addCategory}
    />
  );
}
