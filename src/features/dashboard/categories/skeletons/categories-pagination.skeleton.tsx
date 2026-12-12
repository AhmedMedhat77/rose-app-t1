import { Skeleton } from "@/shared/ui/skeleton";

const PAGINATION_SKELETON_COUNT = 7;

export function CategoriesPaginationSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-10 flex w-full justify-center"
    >
      <div className="flex items-center gap-2">
        {Array.from({ length: PAGINATION_SKELETON_COUNT }, (_, index) => (
          <Skeleton key={index} className="size-8 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
