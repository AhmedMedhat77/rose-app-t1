"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { useCategoryColumns } from "../hooks/use-category-columns";
import { useDeleteCategory } from "../hooks/use-delete-category";
import { DataTable } from "./data-table";
import { DeleteConfirmationDialog } from "../../shared/components/delete-confirmation-dialog";

interface CategoriesTableProps {
  categories: ICategoriesItem[];
}

export function CategoriesTable({ categories }: CategoriesTableProps) {
  const t = useTranslations("Dashboard");

  const [categoryToDelete, setCategoryToDelete] =
    useState<ICategoriesItem | null>(null);

  const { deleteCategory, isPending } = useDeleteCategory();

  const columns = useCategoryColumns({
    onDelete: setCategoryToDelete,
  });

  function handleConfirmDelete() {
    if (!categoryToDelete) return;

    deleteCategory(categoryToDelete.id, {
      onSuccess: () => setCategoryToDelete(null),
    });
  }

  return (
    <>
      <DataTable
        data={categories}
        columns={columns}
        emptyMessage={t("no-categories")}
        label={t("AllCategories")}
      />

      <DeleteConfirmationDialog
        open={!!categoryToDelete}
        title={t("delete-category-title")}
        description={t("delete-category-confirm", {
          name: categoryToDelete?.title ?? "",
        })}
        isPending={isPending}
        onConfirm={handleConfirmDelete}
        onClose={() => setCategoryToDelete(null)}
      />
    </>
  );
}
