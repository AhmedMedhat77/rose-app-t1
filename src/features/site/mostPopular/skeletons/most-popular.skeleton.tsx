import ProductCardSkeleton from "@/shared/components/product-card-skeleton";
import { Skeleton } from "@/shared/ui/skeleton";

const TAB_COUNT = 4;
const PRODUCT_COUNT = 12;

export function MostPopularSkeleton() {
  return (
    <section className="container my-10 lg:my-20" aria-busy="true">
      <div className="my-4 flex flex-col gap-4 sm:my-6 lg:flex-row lg:items-center lg:justify-between">
        <Skeleton className="h-10 w-48" />
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: TAB_COUNT }).map((_, index) => (
            <Skeleton key={index} className="h-11 w-24 shrink-0 rounded-md" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: PRODUCT_COUNT }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
