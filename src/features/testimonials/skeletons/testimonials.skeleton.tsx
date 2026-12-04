import { Skeleton } from "@/shared/ui/skeleton";

const PLACEHOLDER_COUNT = 3;

export function TestimonialsSkeleton() {
  return (
    <div aria-busy="true">
      <div className="mx-auto flex w-fit flex-col items-center gap-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-10 w-56" />
      </div>

      <section className="bg-bg-primary-fade dark:bg-bg-plain mt-10 w-full overflow-hidden px-6 pt-20">
        <div className="flex gap-12 p-10">
          {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
            <div
              key={index}
              className="relative mt-10 flex h-62.5 w-[21.437rem] shrink-0 flex-col items-center rounded-3xl bg-white px-6 pt-[4.75rem] pb-6"
            >
              <Skeleton className="absolute top-0 left-1/2 size-30 -translate-x-1/2 -translate-y-1/2 rounded-full" />
              <Skeleton className="mb-3 h-4 w-28" />
              <Skeleton className="mb-3 h-4 w-20" />
              <Skeleton className="mb-5 h-12 w-full" />
              <Skeleton className="h-3 w-24" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
