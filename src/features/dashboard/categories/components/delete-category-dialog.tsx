"use client";

import { Trash, X } from "lucide-react";
import { useTranslations } from "next-intl";

import type { ICategoriesItem } from "@/shared/lib/types/category.types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";
import { Button } from "@/shared/ui/button";

import { useDeleteCategory } from "../hooks/use-delete-category";

interface DeleteCategoryDialogProps {
  category: ICategoriesItem | null;
  onClose: () => void;
}

export function DeleteCategoryDialog({
  category,
  onClose,
}: DeleteCategoryDialogProps) {
  // Translation
  const t = useTranslations("Dashboard");

  // Hooks
  const { deleteCategory, isPending } = useDeleteCategory();

  // Functions
  function handleOpenChange(open: boolean) {
    if (!open && !isPending) onClose();
  }

  function handleConfirm() {
    if (!category) return;
    deleteCategory(category.id, { onSuccess: onClose });
  }

  return (
    <AlertDialog open={category !== null} onOpenChange={handleOpenChange}>
      <AlertDialogContent
        size="lg"
        className="bg-bg-plain w-full max-w-118.5 gap-6 p-6 ring-0"
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          className="text-text-soft hover:text-text-plain absolute inset-e-4 top-4 bg-transparent transition-opacity hover:bg-transparent"
          onClick={onClose}
          disabled={isPending}
        >
          <X className="size-6" aria-hidden="true" />
          <span className="sr-only">{t("close")}</span>
        </Button>

        <div className="flex flex-col items-center gap-6 text-center">
          <div className="bg-bg-inverse/5 flex size-26 items-center justify-center rounded-full">
            <div className="bg-bg-inverse/15 flex size-17.5 items-center justify-center rounded-full">
              <Trash className="text-text-plain size-7" aria-hidden="true" />
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <AlertDialogTitle className="text-xl font-semibold">
              {t("delete-category-title")}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-text-danger text-base font-normal">
              {t("delete-category-confirm", { name: category?.title ?? "" })}
            </AlertDialogDescription>
          </div>
        </div>

        <AlertDialogFooter className="mx-0 mb-0 grid w-full grid-cols-2 gap-2.5 border-0 bg-transparent p-0">
          <AlertDialogCancel
            className="bg-bg-subtle border-border-default text-text-plain h-11 w-full px-4 py-3"
            disabled={isPending}
          >
            {t("cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            variant="destructive"
            className="h-11 w-full px-4 py-3"
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending ? t("deleting") : t("confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
