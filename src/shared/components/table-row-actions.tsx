import { Pencil, Trash } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

interface RowActionsProps {
  editLabel: string;
  deleteLabel: string;
  editHref: string;
  onDelete: () => void;
}

export function RowActions({
  editHref,
  onDelete,
  editLabel,
  deleteLabel,
}: RowActionsProps) {
  return (
    <div className="flex gap-3">
      <Button
        variant="Edit"
        size="xs"
        nativeButton={false}
        render={<Link href={editHref} />}
      >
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
