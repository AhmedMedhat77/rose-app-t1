import { Skeleton } from "@/shared/ui/skeleton";

export function ChangePasswordSkeleton() {
  return (
    <div aria-hidden="true" className="flex min-h-128 flex-col">
      <div className="flex flex-col gap-6">
        {/* Old password */}
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        <hr className="bg-bg-soft" />

        {/* New password */}
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        {/* Confirm password */}
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>
      </div>

      {/* Submit button */}
      <div className="flex justify-end pt-15">
        <Skeleton className="h-11 w-full rounded-xl sm:w-auto sm:min-w-56" />
      </div>
    </div>
  );
}
