import { Skeleton } from "@/shared/ui/skeleton";

export default function OverviewSkeleton() {
  return (
    <section className="bg-bg-plain flex h-111 flex-col rounded-2xl p-6 shadow-sm">
      <Skeleton className="mb-5 h-7 w-48" />

      <div className="flex-1 overflow-hidden">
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
