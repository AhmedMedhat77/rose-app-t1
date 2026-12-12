import { Pencil, Trash } from "lucide-react";

import { Button } from "@/shared/ui/button";

interface RowActionsProps {
  onEdit: () => void;
  onDelete: () => void;
  editLabel: string;
  deleteLabel: string;
}

export function RowActions({
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
}: RowActionsProps) {
  return (
    <div className="flex gap-3">
      <Button type="button" variant="Edit" size="xs" onClick={onEdit}>
        <Pencil aria-hidden="true" className="size-3.5" />
        {editLabel}
      </Button>
      <Button type="button" variant="delete" size="xs" onClick={onDelete}>
        <Trash aria-hidden="true" className="size-3.5" />
        {deleteLabel}
      </Button>
    </div>
  );
}
