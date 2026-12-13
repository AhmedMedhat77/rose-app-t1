"use client";

import { useTranslations } from "next-intl";

import { useUpdateCategory } from "../hooks/use-update-category";
import type { ICategory } from "../types/categories.types";
import { CategoryForm } from "./category-form";

export function EditCategoryForm({ category }: { category: ICategory }) {
  // Translation
  const t = useTranslations("Dashboard");

  // Hooks
  const { isPending, updateCategory } = useUpdateCategory(category.id);

  return (
    <CategoryForm
      isEdit
      heading={t("update-category-head", { name: category.title })}
      defaultTitle={category.title}
      currentImageUrl={category.image}
      isPending={isPending}
      onSubmit={updateCategory}
    />
  );
}
