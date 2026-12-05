import ProductCardSkeleton from "@/shared/components/product-card-skeleton";
import { Skeleton } from "@/shared/ui/skeleton";

const TAB_COUNT = 4;
const PRODUCT_COUNT = 12;

export function MostPopularSkeleton() {
  return (
    <section className="container my-20" aria-busy="true">
      <div className="my-6 flex items-center justify-between gap-4">
        <Skeleton className="h-10 w-48" />
        <div className="flex gap-2">
          {Array.from({ length: TAB_COUNT }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-24 rounded-md" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: PRODUCT_COUNT }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
