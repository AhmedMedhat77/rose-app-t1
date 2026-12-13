"use client";

import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { useCategoryColumns } from "../hooks/use-category-columns";
import { DataTable } from "./data-table";
import { DeleteCategoryDialog } from "./delete-category-dialog";
import { useState } from "react";

interface CategoriesTableProps {
  categories: ICategoriesItem[];
}

export function CategoriesTable({ categories }: CategoriesTableProps) {
  // Translation
  const t = useTranslations("Dashboard");
  // State
  const [categoryToDelete, setCategoryToDelete] =
    useState<ICategoriesItem | null>(null);

  // Hooks
  const columns = useCategoryColumns({ onDelete: setCategoryToDelete });

  return (
    <>
      <DataTable
        data={categories}
        columns={columns}
        emptyMessage={t("no-categories")}
      />

      <DeleteCategoryDialog
        category={categoryToDelete}
        onClose={() => setCategoryToDelete(null)}
      />
    </>
  );
}
