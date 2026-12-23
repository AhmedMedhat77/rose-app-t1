"use client";

import { useTranslations } from "next-intl";

import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";

import { DeleteDialog } from "../../components/delete-dialog";
import { useDeleteOccasion } from "../hooks/use-delete-occasion";

interface DeleteOccasionDialogProps {
  occasion: IOccasionsItem | null;
  onClose: () => void;
}

export function DeleteOccasionDialog({
  occasion,
  onClose,
}: DeleteOccasionDialogProps) {
  const t = useTranslations("Dashboard");
  const { deleteOccasion, isPending } = useDeleteOccasion();

  function handleConfirm() {
    if (!occasion) return;
    deleteOccasion(occasion.id, { onSuccess: onClose });
  }

  return (
    <DeleteDialog
      open={occasion !== null}
      title={t("delete-occasion-title")}
      description={t("delete-occasion-confirm", {
        name: occasion?.title ?? "",
      })}
      isPending={isPending}
      onClose={onClose}
      onConfirm={handleConfirm}
    />
  );
}
