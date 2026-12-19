import { Skeleton } from "@/shared/ui/skeleton";

export function CategoriesSearchSkeleton() {
  return (
    <div aria-hidden="true" className="py-4.5">
      <Skeleton className="h-12.5 w-full rounded-lg" />
    </div>
  );
}
