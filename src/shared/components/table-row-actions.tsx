"use client";

import { Pencil, Trash } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

interface RowActionsProps {
  editLabel: string;
  deleteLabel: string;
  /** Accessible names that identify the row, e.g. "Edit Roses". */
  editAriaLabel: string;
  deleteAriaLabel: string;
  editHref: string;
  onDelete: () => void;
  disableDelete?: boolean;
}

export function RowActions({
  editHref,
  onDelete,
  editLabel,
  deleteLabel,
  editAriaLabel,
  deleteAriaLabel,
  disableDelete = false,
}: RowActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="Edit"
        size="xs"
        nativeButton={false}
        render={<Link href={editHref} />}
        aria-label={editAriaLabel}
      >
        <Pencil aria-hidden="true" className="size-3.5" />
        {editLabel}
      </Button>

      <Button
        type="button"
        variant="delete"
        size="xs"
        disabled={disableDelete}
        className="bg-bg-danger-fade border-border-danger hover:bg-bg-danger hover:text-text-inverse"
        onClick={onDelete}
        aria-label={deleteAriaLabel}
      >
        <Trash aria-hidden="true" className="size-3.5" />
        {deleteLabel}
      </Button>
    </div>
  );
}
