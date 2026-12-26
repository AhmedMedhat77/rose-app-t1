"use client";

import { MoreVertical, Pencil, Trash2 } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface RowActionsProps {
  editLabel: string;
  deleteLabel: string;
  /** Accessible names that identify the row, e.g. "Edit Roses". */
  editAriaLabel: string;
  deleteAriaLabel: string;
  editHref: string;
  onDelete: () => void;
  disableDelete?: boolean;
  actionsAriaLabel?: string;
}

export function RowActions({
  editHref,
  onDelete,
  editLabel,
  deleteLabel,
  editAriaLabel,
  deleteAriaLabel,
  disableDelete = false,
  actionsAriaLabel = "Actions",
}: RowActionsProps) {
  return (
    <>
      {/* Desktop */}
      <div className="hidden items-center justify-end gap-2 md:flex">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          className="bg-bg-info-fade text-text-info hover:bg-bg-info-faint h-6 gap-1 px-2 text-xs"
          render={<Link href={editHref} />}
          aria-label={editAriaLabel}
        >
          <Pencil aria-hidden="true" className="size-3" />
          {editLabel}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disableDelete}
          className="bg-bg-danger-fade text-text-danger hover:bg-bg-danger-faint h-6 gap-1 px-2 text-xs"
          onClick={onDelete}
          aria-label={deleteAriaLabel}
        >
          <Trash2 aria-hidden="true" className="size-3" />
          {deleteLabel}
        </Button>
      </div>

      {/* Mobile */}
      <div className="flex justify-end md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" aria-label={actionsAriaLabel}>
                <MoreVertical className="size-4" aria-hidden="true" />
              </Button>
            }
          />

          <DropdownMenuContent align="end">
            <DropdownMenuItem
              nativeButton={false}
              render={<Link href={editHref} />}
              aria-label={editAriaLabel}
            >
              <Pencil className="text-text-info size-4" aria-hidden="true" />
              {editLabel}
            </DropdownMenuItem>

            <DropdownMenuItem
              disabled={disableDelete}
              className="text-text-danger focus:text-text-danger"
              aria-label={deleteAriaLabel}
              onClick={onDelete}
            >
              <Trash2 className="size-4" aria-hidden="true" />
              {deleteLabel}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}
