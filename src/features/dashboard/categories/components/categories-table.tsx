"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";
import { DataTable } from "@/shared/components/data-table";
import { DeleteConfirmationDialog } from "@/features/dashboard/shared/components/delete-confirmation-dialog";

import { useCategoryColumns } from "../hooks/use-category-columns";
import { useDeleteCategory } from "../hooks/use-delete-category";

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
