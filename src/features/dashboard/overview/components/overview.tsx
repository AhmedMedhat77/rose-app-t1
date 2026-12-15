"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

import { useStatistics } from "../hooks/use-statistics";

import TopSellingProducts from "./top-selling-products";
import LowStockProducts from "./low-stock-products";
import Summary from "./summary";
import SummarySkeleton from "../skeletons/summary-skeleton";
import AllCategories from "./all-categories";
import OverviewSkeleton from "../skeletons/overview-skeleton";
import DonutChartSkeleton from "../skeletons/donut-chart.skeleton";
import AreaChartSkeleton from "../skeletons/area-chart.skeleton";

const OrdersStatusChart = dynamic(() => import("./orders-status-chart"), {
  loading: () => <DonutChartSkeleton className="lg:col-span-1" />,
});
const RevenueChart = dynamic(() => import("./revenue-chart"), {
  loading: () => <AreaChartSkeleton className="lg:col-span-2" />,
});

export default function Overview() {
  const t = useTranslations("Overview");

  const {
    data,
    isPending,
    isFetching,
    isError,
    params,
    setRevenuePeriod,
    topProductsRef,
    lowStockRef,
  } = useStatistics();

  if (isPending) {
    return (
      <div className="flex flex-col gap-6">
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

  if (isError && !data) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <p className="text-text-danger text-sm">{t("fetchError")}</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <section className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Summary summary={data.summary} />
        <AllCategories categories={data.categories} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <OrdersStatusChart
          className="lg:col-span-1"
          ordersStatus={data.orderStatus}
        />
        <RevenueChart
          className="lg:col-span-2"
          currency={data.summary.currency}
          revenue={data.revenue}
          period={params.revenuePeriod}
          isLoading={isFetching && data.revenue.period !== params.revenuePeriod}
          onPeriodChange={setRevenuePeriod}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TopSellingProducts
          products={data.topSellingProducts}
          currency={data.summary.currency}
          sentinelRef={topProductsRef}
          hasMore={params.topProductsLimit < 50}
        />

        <LowStockProducts
          products={data.lowStockProducts}
          sentinelRef={lowStockRef}
          hasMore={params.lowStockLimit < 100}
        />
      </div>
    </section>
  );
}
