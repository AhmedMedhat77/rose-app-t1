import { Skeleton } from "@/shared/ui/skeleton";
import { cn } from "cn";

interface OverviewSkeletonProps {
  className?: string;
}

export default function OverviewSkeleton({ className }: OverviewSkeletonProps) {
  return (
    <section
      className={cn(
        "bg-bg-plain flex min-h-0 flex-col rounded-2xl p-6 shadow-sm",
        className,
      )}
    >
      <Skeleton className="mb-5 h-7 w-48" />

      <div className="min-h-0 flex-1 overflow-hidden">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 border-b py-3 last:border-b-0"
          >
            <Skeleton className="h-5 w-3/5" />
            <Skeleton className="h-5 w-20 shrink-0" />
          </div>
        ))}
      </div>
    </section>
  );
}
