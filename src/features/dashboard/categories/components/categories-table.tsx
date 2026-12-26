"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { useCategoryColumns } from "../hooks/use-category-columns";
import { DataTable } from "@/shared/components/data-table";
import { DeleteCategoryDialog } from "./delete-category-dialog";

interface CategoriesTableProps {
  categories: ICategoriesItem[];
}

export function CategoriesTable({ categories }: CategoriesTableProps) {
  const t = useTranslations("Dashboard");
  const [categoryToDelete, setCategoryToDelete] =
    useState<ICategoriesItem | null>(null);

  const columns = useCategoryColumns({ onDelete: setCategoryToDelete });

  return (
    <>
      <DataTable
        data={categories}
        columns={columns}
        emptyMessage={t("no-categories")}
        label={t("AllCategories")}
      />

      <DeleteCategoryDialog
        category={categoryToDelete}
        onClose={() => setCategoryToDelete(null)}
      />
    </>
  );
}
