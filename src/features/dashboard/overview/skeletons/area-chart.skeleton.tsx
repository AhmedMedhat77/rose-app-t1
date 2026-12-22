import { cn } from "cn";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

interface AreaChartSkeletonProps {
  className?: string;
}

const AXIS_TICKS = Array.from({ length: 5 });

const AREA_PATH =
  "M0,78 C8,70 14,58 22,60 C30,62 34,44 42,46 C50,48 54,32 62,28 C70,24 74,46 82,42 C90,38 94,24 100,20 L100,100 L0,100 Z";

const LINE_PATH =
  "M0,78 C8,70 14,58 22,60 C30,62 34,44 42,46 C50,48 54,32 62,28 C70,24 74,46 82,42 C90,38 94,24 100,20";

export default function AreaChartSkeleton({
  className,
}: AreaChartSkeletonProps) {
  return (
    <div className={cn("h-full", className)}>
      <Card className="bg-bg-plain flex h-full w-full flex-col rounded-2xl px-6 py-4 ring-0">
        <CardHeader className="flex flex-row items-center justify-between gap-3 pb-0">
          <CardTitle>
            <Skeleton className="h-8 w-28" />
          </CardTitle>
          {/* period tabs */}
          <Skeleton className="h-9 w-32 rounded-lg" />
        </CardHeader>

        <CardContent>
          <div className="flex aspect-video w-full gap-3">
            {/* y axis ticks */}
            <div className="flex flex-col justify-between py-1">
              {AXIS_TICKS.map((_, index) => (
                <Skeleton key={index} className="h-3 w-6" />
              ))}
            </div>

            {/* plot */}
            <div className="relative flex-1 animate-pulse">
              {/* horizontal grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {AXIS_TICKS.map((_, index) => (
                  <div key={index} className="bg-border-muted h-px w-full" />
                ))}
              </div>

              {/* area */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <path d={AREA_PATH} className="fill-muted/60" />
                <path
                  d={LINE_PATH}
                  fill="none"
                  strokeWidth={2}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="stroke-muted"
                />
              </svg>
            </div>
          </div>

          {/* x axis ticks */}
          <div className="mt-2 flex justify-between ps-9">
            {AXIS_TICKS.map((_, index) => (
              <Skeleton key={index} className="h-3 w-8" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
