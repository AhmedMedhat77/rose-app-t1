import { cn } from "cn";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

interface DonutChartSkeletonProps {
  className?: string;
}

const LEGEND_ITEMS = Array.from({ length: 3 });

export default function DonutChartSkeleton({
  className,
}: DonutChartSkeletonProps) {
  return (
    <Card
      className={cn(
        "bg-bg-plain flex h-full w-full flex-col rounded-2xl p-4 ring-0",
        className,
      )}
    >
      <CardHeader className="items-center pb-0">
        <CardTitle className="w-full">
          <Skeleton className="mx-auto h-8 w-40" />
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col pb-0">
        {/* donut */}
        <div className="relative mx-auto flex aspect-square h-70 w-full items-center justify-center">
          <Skeleton className="size-50 rounded-full" />
          <div className="bg-bg-plain absolute size-25 rounded-full" />
        </div>

        {/* legend */}
        <div className="mx-auto mt-2 grid w-full max-w-69 gap-3">
          {LEGEND_ITEMS.map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-[12px_1fr_auto] items-center gap-2"
            >
              <Skeleton className="size-2.5 rounded-full" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-14" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
