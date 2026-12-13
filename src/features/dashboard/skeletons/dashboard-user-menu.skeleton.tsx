import { cn } from "@/shared/lib/utils/cn.util";
import { Skeleton } from "@/shared/ui/skeleton";

import type { DashboardUserMenuVariant } from "../layout/dashboard-user-menu-client";

interface DashboardUserMenuSkeletonProps {
  variant: DashboardUserMenuVariant;
}

export function DashboardUserMenuSkeleton({
  variant,
}: DashboardUserMenuSkeletonProps) {
  return (
    <Skeleton
      className={cn(
        "rounded-full",
        variant === "desktop" ? "h-12 w-full" : "h-10 w-20",
      )}
    />
  );
}
