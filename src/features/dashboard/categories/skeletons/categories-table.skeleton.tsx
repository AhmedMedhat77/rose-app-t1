import { Skeleton } from "@/shared/ui/skeleton";

const CATEGORY_ROW_SKELETON_COUNT = 6;

export function CategoriesTableSkeleton() {
  return (
    <div className="flex flex-col gap-4 py-4.5">
      <Skeleton className="h-12.5 w-full rounded-lg" />
      <div className="flex flex-col gap-3">
        {Array.from({ length: CATEGORY_ROW_SKELETON_COUNT }, (_, index) => (
          <Skeleton key={index} className="h-15 w-full" />
        ))}
      </div>
    </div>
  );
}
