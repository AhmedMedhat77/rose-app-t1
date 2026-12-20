import { cn } from "@/shared/lib/utils/cn.util";

interface VerticalDividerProps {
  className?: string;
}

export default function VerticalDivider({ className }: VerticalDividerProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("bg-bg-soft h-13 w-px shrink-0", className)}
    />
  );
}
