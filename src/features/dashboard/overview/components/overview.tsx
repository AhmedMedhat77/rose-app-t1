"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

import { RetryButton } from "@/shared/components/retry-button";

import { useStatistics } from "../hooks/use-statistics";

import TopSellingProducts from "./top-selling-products";
import LowStockProducts from "./low-stock-products";
import Summary from "./summary";
import AllCategories from "./all-categories";
import DonutChartSkeleton from "../skeletons/donut-chart.skeleton";
import AreaChartSkeleton from "../skeletons/area-chart.skeleton";
import { OverviewPageSkeleton } from "../skeletons/overview-page.skeleton";
import { StatisticsError } from "../lib/apis/statistics-query";
import {
  MAX_LOW_STOCK_LIMIT,
  MAX_TOP_PRODUCTS_LIMIT,
} from "../lib/constants/statistics.constant";
import type { IAdminStatistics } from "../lib/types/statistics.types";

const OrdersStatusChart = dynamic(() => import("./orders-status-chart"), {
  loading: () => <DonutChartSkeleton className="lg:col-span-1" />,
});
const RevenueChart = dynamic(() => import("./revenue-chart"), {
  loading: () => <AreaChartSkeleton className="lg:col-span-2" />,
});

function getErrorKey(error: Error | null) {
  const code = error instanceof StatisticsError ? error.code : undefined;
  if (code === 401) return "sessionExpired";
  if (code === 403) return "forbidden";
  return "fetchError";
}

interface OverviewProps {
  initialData?: IAdminStatistics;
}

export default function Overview({ initialData }: OverviewProps) {
  const t = useTranslations("Overview");

  const {
    data,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
    params,
    setRevenuePeriod,
    topProductsRef,
    lowStockRef,
  } = useStatistics(initialData);

  if (isPending) return <OverviewPageSkeleton />;

  if (isError && !data) {
    return (
      <div className="flex min-h-75 flex-col items-center justify-center gap-3">
        <p role="alert" className="text-text-danger text-sm">
          {t(getErrorKey(error))}
        </p>
        <RetryButton label={t("retry")} onRetry={() => refetch()} />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="flex flex-col gap-6">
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
          hasMore={
            params.topProductsLimit < MAX_TOP_PRODUCTS_LIMIT &&
            data.topSellingProducts.length >= params.topProductsLimit
          }
        />

        <LowStockProducts
          products={data.lowStockProducts}
          sentinelRef={lowStockRef}
          hasMore={
            params.lowStockLimit < MAX_LOW_STOCK_LIMIT &&
            data.lowStockProducts.length >= params.lowStockLimit
          }
        />
      </div>
    </div>
  );
}
