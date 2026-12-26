"use client";

import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { DeleteDialog } from "../../components/delete-dialog";
import { useDeleteCategory } from "../hooks/use-delete-category";

interface DeleteCategoryDialogProps {
  category: ICategoriesItem | null;
  onClose: () => void;
}

export function DeleteCategoryDialog({
  category,
  onClose,
}: DeleteCategoryDialogProps) {
  const t = useTranslations("Dashboard");
  const { deleteCategory, isPending } = useDeleteCategory();

  function handleConfirm() {
    if (!category) return;
    deleteCategory(category.id, { onSuccess: onClose });
  }

  return (
    <DeleteDialog
      open={category !== null}
      title={t("delete-category-title")}
      description={t("delete-category-confirm", {
        name: category?.title ?? "",
      })}
      isPending={isPending}
      onClose={onClose}
      onConfirm={handleConfirm}
    />
  );
}
