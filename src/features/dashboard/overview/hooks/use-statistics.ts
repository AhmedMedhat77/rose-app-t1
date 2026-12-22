"use client";

import { useEffect, useRef, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { TStatisticsQuery } from "../lib/schemas/statistics.schema";
import { overviewKeys } from "../lib/constants/overview-keys.constant";
import {
  fetchAdminStatistics,
  StatisticsError,
} from "../lib/apis/statistics-query";
import type { IAdminStatistics } from "../lib/types/statistics.types";
import {
  DEFAULT_STATISTICS_PARAMS,
  LOW_STOCK_STEP,
  MAX_LOW_STOCK_LIMIT,
  MAX_TOP_PRODUCTS_LIMIT,
  STATISTICS_STALE_TIME_MS,
  TOP_PRODUCTS_STEP,
} from "../lib/constants/statistics.constant";

const MAX_RETRIES = 2;

// A 4xx answer (signed out, forbidden, bad input) does not change on retry.
function shouldRetry(failureCount: number, error: Error) {
  const isClientError = error instanceof StatisticsError && error.code < 500;
  return !isClientError && failureCount < MAX_RETRIES;
}

export function useStatistics(initialData?: IAdminStatistics) {
  const [params, setParams] = useState(DEFAULT_STATISTICS_PARAMS);

  const topProductsRef = useRef<HTMLDivElement>(null);
  const lowStockRef = useRef<HTMLDivElement>(null);

  const loadingMoreRef = useRef(false);

  const { data, isPending, isFetching, isError, error, refetch } = useQuery({
    queryKey: overviewKeys.statistics(params),
    queryFn: () => fetchAdminStatistics(params),
    // The server result belongs to the first view only.
    initialData: params === DEFAULT_STATISTICS_PARAMS ? initialData : undefined,
    placeholderData: keepPreviousData,
    staleTime: STATISTICS_STALE_TIME_MS,
    retry: shouldRetry,
  });

  useEffect(() => {
    if (!isFetching) {
      loadingMoreRef.current = false;
    }
  }, [isFetching]);

  useEffect(() => {
    const observerOptions = {
      rootMargin: "100px",
      threshold: 0,
    };

    const topProductsObserver = topProductsRef.current
      ? new IntersectionObserver(
          (entries) => {
            if (
              !entries.some((entry) => entry.isIntersecting) ||
              loadingMoreRef.current ||
              isFetching ||
              params.topProductsLimit >= MAX_TOP_PRODUCTS_LIMIT
            ) {
              return;
            }

            loadingMoreRef.current = true;

            setParams((previous) => ({
              ...previous,
              topProductsLimit: Math.min(
                previous.topProductsLimit + TOP_PRODUCTS_STEP,
                MAX_TOP_PRODUCTS_LIMIT,
              ),
            }));
          },
          {
            ...observerOptions,
            root: topProductsRef.current.parentElement,
          },
        )
      : null;

    const lowStockObserver = lowStockRef.current
      ? new IntersectionObserver(
          (entries) => {
            if (
              !entries.some((entry) => entry.isIntersecting) ||
              loadingMoreRef.current ||
              isFetching ||
              params.lowStockLimit >= MAX_LOW_STOCK_LIMIT
            ) {
              return;
            }

            loadingMoreRef.current = true;

            setParams((previous) => ({
              ...previous,
              lowStockLimit: Math.min(
                previous.lowStockLimit + LOW_STOCK_STEP,
                MAX_LOW_STOCK_LIMIT,
              ),
            }));
          },
          {
            ...observerOptions,
            root: lowStockRef.current.parentElement,
          },
        )
      : null;

    if (topProductsObserver && topProductsRef.current) {
      topProductsObserver.observe(topProductsRef.current);
    }

    if (lowStockObserver && lowStockRef.current) {
      lowStockObserver.observe(lowStockRef.current);
    }

    return () => {
      topProductsObserver?.disconnect();
      lowStockObserver?.disconnect();
    };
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
