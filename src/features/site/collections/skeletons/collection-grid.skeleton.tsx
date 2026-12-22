import { Skeleton } from "@/shared/ui/skeleton";

const SKELETON_CARD_COUNT = 8;

export function CollectionGridSkeleton() {
  return (
    <ul
      aria-hidden
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4"
    >
      {/* Index as key is acceptable here: static placeholders */}
      {Array.from({ length: SKELETON_CARD_COUNT }).map((_, i) => (
        <li
          key={i}
          className="border-border-muted bg-bg-plain dark:bg-bg-subtle overflow-hidden rounded-xl border"
        >
          <Skeleton className="aspect-square w-full rounded-none" />
          <div className="flex items-center justify-between gap-3 p-3 sm:p-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <Skeleton className="hidden size-9 rounded-full sm:block" />
          </div>
        </li>
      ))}
    </ul>
  );
}
