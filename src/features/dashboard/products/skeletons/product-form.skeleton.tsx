import { Skeleton } from "@/shared/ui/skeleton";

export function ProductFormSkeleton() {
  return (
    <div className="flex w-full max-w-[750px] flex-col gap-6">
      <Skeleton className="h-8 w-48" />
      <div className="bg-bg-plain flex flex-col gap-6 rounded-2xl p-6">
        <Skeleton className="h-12.25 w-full" />
        <Skeleton className="h-37.5 w-full" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Skeleton className="h-12.25 w-full" />
          <Skeleton className="h-12.25 w-full" />
          <Skeleton className="h-12.25 w-full" />
        </div>
        <Skeleton className="h-12.25 w-full" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Skeleton className="h-14.25 w-full" />
          <Skeleton className="h-14.25 w-full" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Skeleton className="h-12.25 w-full" />
          <Skeleton className="h-12.25 w-full" />
        </div>
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}
