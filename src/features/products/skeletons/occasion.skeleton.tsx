// features/products/components/products-filters/occasion-skeleton.tsx
import { Skeleton } from "@/shared/ui/skeleton";

const SKELETON_TILES = 6;

export function OccasionSkeleton() {
  return (
    <div className="flex max-h-60.5 grid-cols-2 flex-wrap gap-2.5 overflow-hidden">
      {Array.from({ length: SKELETON_TILES }).map((_, index) => (
        <Skeleton key={index} className="h-18.5 w-33.25 rounded-lg" />
      ))}
    </div>
  );
}
