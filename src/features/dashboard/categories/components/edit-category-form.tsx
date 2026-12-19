"use client";

import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { useUpdateCategory } from "../hooks/use-update-category";
import { CategoryForm } from "./category-form";

export function EditCategoryForm({ category }: { category: ICategoriesItem }) {
  const t = useTranslations("Dashboard");

  const { isPending, updateCategory } = useUpdateCategory(category.id);

  return (
    <CategoryForm
      mode="edit"
      heading={t("update-category-head", { name: category.title })}
      defaultTitle={category.title}
      currentImageUrl={category.image}
      isPending={isPending}
      onSubmit={updateCategory}
    />
  );
}
