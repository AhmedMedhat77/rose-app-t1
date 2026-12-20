"use client";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

const MAX_BADGE_COUNT = 99;

interface HeaderIconBadgeProps {
  count: number;
  isError?: boolean;
  errorLabel?: string;
  onRetry?: () => void;
}

/** Displays a capped unread/item count badge or a retry button on fetch error. */
export function HeaderIconBadge({
  count,
  isError = false,
  errorLabel,
  onRetry,
}: HeaderIconBadgeProps) {
  if (isError) {
    return (
      <Button
        type="button"
        size="icon-xs"
        variant="destructive"
        aria-label={errorLabel}
        title={errorLabel}
        onClick={onRetry}
        className="absolute inset-e-0 -top-1 size-3.5 rounded-full p-0"
      >
        !
      </Button>
    );
  }

  if (count <= 0) return null;

  return (
    <Badge className="bg-bg-danger dark:bg-bg-danger text-text-inverse dark:text-secondary-foreground absolute inset-e-0 -top-1 flex size-3.5 items-center justify-center rounded-full">
      {count > MAX_BADGE_COUNT ? `${MAX_BADGE_COUNT}+` : count}
    </Badge>
  );
}
