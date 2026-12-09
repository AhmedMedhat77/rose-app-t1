"use client";

import { useTranslations } from "next-intl";

import { useStatistics } from "../hooks/use-statistics";

import TopSellingProducts from "./top-selling-products";
import LowStockProducts from "./low-stock-products";
import Summary from "./summary";
import SummarySkeleton from "../skeletons/summary-skeleton";
import AllCategories from "./all-categories";
import OverviewSkeleton from "../skeletons/overview-skeleton";

export default function Overview() {
  // translations
  const t = useTranslations("Overview");
  // data
  const {
    data,
    isPending,
    isError,
    error,
    params,
    topProductsRef,
    lowStockRef,
  } = useStatistics();
  // skeleton
  if (isPending) {
    return (
      <>
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SummarySkeleton />
            <OverviewSkeleton />
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <OverviewSkeleton />
            <OverviewSkeleton />
          </div>
        </div>
      </>
    );
  }

  if (isError && !data) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <p className="text-destructive text-sm">
          {error?.message || t("fetchError")}
        </p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <section className="bg-bg-muted flex flex-col gap-6 p-4">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Summary summary={data.summary} />
        <AllCategories categories={data.categories} />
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
