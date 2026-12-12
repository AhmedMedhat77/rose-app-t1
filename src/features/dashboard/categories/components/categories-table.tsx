"use client";

import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { useCategoryColumns } from "../hooks/use-category-columns";
import { DataTable } from "./data-table";

interface CategoriesTableProps {
  categories: ICategoriesItem[];
}

// TODO: connect these once the category editor and delete action exist.
function handleEditCategory(category: ICategoriesItem) {
  void category;
}

function handleDeleteCategory(category: ICategoriesItem) {
  void category;
}

export function CategoriesTable({ categories }: CategoriesTableProps) {
  // Translation
  const t = useTranslations("Dashboard");

  // Hooks
  const columns = useCategoryColumns({
    onEdit: handleEditCategory,
    onDelete: handleDeleteCategory,
  });

  return (
    <DataTable
      data={categories}
      columns={columns}
      emptyMessage={t("no-categories")}
    />
  );
}
