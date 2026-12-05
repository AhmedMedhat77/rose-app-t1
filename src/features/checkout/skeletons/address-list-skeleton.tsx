import { Skeleton } from "@/shared/ui/skeleton";

type AddressListSkeletonProps = {
  label: string;
  rows?: number;
};

export default function AddressListSkeleton({
  label,
  rows = 3,
}: AddressListSkeletonProps) {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-3">
      <span className="sr-only">{label}</span>

      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-22.75 w-full rounded-lg" />
      ))}
    </div>
  );
}
