"use client";

import { useEffect, useRef, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { TStatisticsQuery } from "../lib/schemas/statistics.schema";
import { overviewKeys } from "../lib/constant/overview.keys";
import { fetchAdminStatistics } from "../lib/apis/statistics-query";

const INITIAL_TOP_PRODUCTS_LIMIT = 10;
const MAX_TOP_PRODUCTS_LIMIT = 50;
const TOP_PRODUCTS_STEP = 10;
const INITIAL_LOW_STOCK_LIMIT = 20;
const MAX_LOW_STOCK_LIMIT = 100;
const LOW_STOCK_STEP = 20;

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
    queryFn: () => fetchAdminStatistics(params),
    placeholderData: keepPreviousData,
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
