"use client";

import { DeleteDialog } from "../../components/delete-dialog";

interface DeleteConfirmationDialogProps {
  open: boolean;
  title: string;
  description: string;
  isPending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteConfirmationDialog({
  open,
  title,
  description,
  isPending,
  onConfirm,
  onClose,
}: DeleteConfirmationDialogProps) {
  return (
    <DeleteDialog
      open={open}
      title={title}
      description={description}
      isPending={isPending}
      onConfirm={onConfirm}
      onClose={onClose}
    />
  );
}
