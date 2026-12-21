"use client";

import { useRouter } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

interface RetryButtonProps {
  label: string;
  /** Defaults to re-rendering the current route on the server. */
  onRetry?: () => void;
}

export function RetryButton({ label, onRetry }: RetryButtonProps) {
  // Navigation
  const router = useRouter();

  return (
    <Button type="button" onClick={onRetry ?? (() => router.refresh())}>
      {label}
    </Button>
  );
}
