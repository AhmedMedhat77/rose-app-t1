import { Pencil, Trash } from "lucide-react";
import { Button } from "@/shared/ui/button";

type RowActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
  editLabel: string;
  deleteLabel: string;
};

export function RowActions({
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
}: RowActionsProps) {
  return (
    <div className="flex gap-3">
      <Button type="button" variant="Edit" size="xs" onClick={onEdit}>
        <Pencil size={14} />
        {editLabel}
      </Button>
      <Button type="button" variant="delete" size="xs" onClick={onDelete}>
        <Trash size={14} />
        {deleteLabel}
      </Button>
    </div>
  );
}
