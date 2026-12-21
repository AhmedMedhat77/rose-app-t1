import { useTranslations } from "next-intl";

import AreaChartSkeleton from "./area-chart.skeleton";
import DonutChartSkeleton from "./donut-chart.skeleton";
import OverviewSkeleton from "./overview-skeleton";
import SummarySkeleton from "./summary-skeleton";

export function OverviewPageSkeleton() {
  const t = useTranslations("Overview");

  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">{t("loading")}</span>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SummarySkeleton />
        <OverviewSkeleton className="h-72 sm:h-76 lg:h-81.5" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DonutChartSkeleton className="lg:col-span-1" />
        <AreaChartSkeleton className="lg:col-span-2" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <OverviewSkeleton className="h-96 sm:h-105 lg:h-111" />
        <OverviewSkeleton className="h-96 sm:h-105 lg:h-111" />
      </div>
    </div>
  );
}
