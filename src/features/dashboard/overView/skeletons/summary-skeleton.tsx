import { Skeleton } from "@/shared/ui/skeleton";

export default function SummarySkeleton() {
  return (
    <div className="bg-bg-plain grid h-72 grid-cols-2 gap-4 rounded-2xl p-6 shadow-sm sm:h-76 lg:h-81.5">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col justify-between gap-2 rounded-2xl p-4"
        >
          <Skeleton className="size-8.75 rounded-md" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}
