"use client";

import { useEffect, useRef, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { IApiResponse } from "@/shared/lib/types/api";

import type { TStatisticsQuery } from "../lib/schemas/statistics.schema";
import { overviewKeys } from "../lib/constant/overview.keys";
import type { IAdminStatistics } from "../lib/types/statistics.types";

const INITIAL_TOP_PRODUCTS_LIMIT = 10;
const MAX_TOP_PRODUCTS_LIMIT = 50;
const TOP_PRODUCTS_STEP = 10;
const INITIAL_LOW_STOCK_LIMIT = 20;
const MAX_LOW_STOCK_LIMIT = 100;
const LOW_STOCK_STEP = 20;

async function getAdminStatisticsQuery(
  params: TStatisticsQuery,
  signal: AbortSignal,
): Promise<IAdminStatistics> {
  const searchParams = new URLSearchParams({
    revenuePeriod: params.revenuePeriod,
    lowStockThreshold: String(params.lowStockThreshold),
    topProductsLimit: String(params.topProductsLimit),
    lowStockLimit: String(params.lowStockLimit),
  });
  const response = await fetch(
    `/api/admin-overview?${searchParams.toString()}`,
    { signal },
  );
  const result: IApiResponse<IAdminStatistics> = await response.json();

  if (!response.ok || !result.status || !result.payload) {
    throw new Error(result.message || "Unable to fetch statistics");
  }

  return result.payload;
}

export function useStatistics() {
  const [params, setParams] = useState<TStatisticsQuery>({
    revenuePeriod: "monthly",
    lowStockThreshold: 20,
    topProductsLimit: INITIAL_TOP_PRODUCTS_LIMIT,
    lowStockLimit: INITIAL_LOW_STOCK_LIMIT,
  });

  const topProductsRef = useRef<HTMLDivElement>(null);
  const lowStockRef = useRef<HTMLDivElement>(null);

  const loadingMoreRef = useRef(false);

  const { data, isPending, isFetching, isError, error, refetch } = useQuery({
    queryKey: overviewKeys.statistics(params),
    queryFn: ({ signal }) => getAdminStatisticsQuery(params, signal),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (!isFetching) {
      loadingMoreRef.current = false;
    }
  }, [isFetching]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const isTopProductsVisible = entries.some(
          (entry) =>
            entry.target === topProductsRef.current && entry.isIntersecting,
        );

        const isLowStockVisible = entries.some(
          (entry) =>
            entry.target === lowStockRef.current && entry.isIntersecting,
        );

        if (loadingMoreRef.current || isFetching) return;

        if (
          isTopProductsVisible &&
          params.topProductsLimit < MAX_TOP_PRODUCTS_LIMIT
        ) {
          loadingMoreRef.current = true;

          setParams((previous) => ({
            ...previous,
            topProductsLimit: Math.min(
              previous.topProductsLimit + TOP_PRODUCTS_STEP,
              MAX_TOP_PRODUCTS_LIMIT,
            ),
          }));

          return;
        }

        if (isLowStockVisible && params.lowStockLimit < MAX_LOW_STOCK_LIMIT) {
          loadingMoreRef.current = true;

          setParams((previous) => ({
            ...previous,
            lowStockLimit: Math.min(
              previous.lowStockLimit + LOW_STOCK_STEP,
              MAX_LOW_STOCK_LIMIT,
            ),
          }));
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0,
      },
    );

    if (topProductsRef.current) {
      observer.observe(topProductsRef.current);
    }

    if (lowStockRef.current) {
      observer.observe(lowStockRef.current);
    }

    return () => observer.disconnect();
  }, [isFetching, params.topProductsLimit, params.lowStockLimit]);

  function setRevenuePeriod(revenuePeriod: TStatisticsQuery["revenuePeriod"]) {
    setParams((previous) => ({
      ...previous,
      revenuePeriod,
    }));
  }

  return {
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
  };
}
