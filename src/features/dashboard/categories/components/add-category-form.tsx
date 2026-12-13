"use client";

import { useTranslations } from "next-intl";

import { useAddCategory } from "../hooks/use-add-category";
import { CategoryForm } from "./category-form";

export function AddCategoryForm() {
  // Translation
  const t = useTranslations("Dashboard");

  // Hooks
  const { isPending, addCategory } = useAddCategory();

  return (
    <CategoryForm
      heading={t("add-category")}
      isPending={isPending}
      onSubmit={addCategory}
    />
  );
}
