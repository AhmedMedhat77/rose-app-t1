"use client";

import type { ReactNode } from "react";
import type { UseInfiniteQueryResult } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import FetchFeedback from "@/shared/components/fetch-feedback";
import { useInfiniteSentinel } from "@/features/site/products/hooks/use-infinite-sentinel";

interface FilterResultsProps<T> {
  query: UseInfiniteQueryResult<T[]>;
  skeleton: ReactNode;
  className: string;
  layout: "list" | "grid";
  renderItem: (item: T) => ReactNode;
}

export default function FilterResults<T>({
  query,
  skeleton,
  className,
  layout,
  renderItem,
}: FilterResultsProps<T>) {
  const t = useTranslations("productFilter");
  const {
    data,
    isPending,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = query;
  const { rootRef, sentinelRef } = useInfiniteSentinel({
    onReach: fetchNextPage,
    enabled: hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
  });
  const feedbackClass = layout === "grid" ? "col-span-2" : "shrink-0";

  if (isPending) return skeleton;
  if (isError && !data) {
    return (
      <FetchFeedback>
        {t("filtersError")}
        <button
          type="button"
          className="text-text-danger underline underline-offset-4"
          onClick={() => refetch()}
        >
          {t("filtersRetry")}
        </button>
      </FetchFeedback>
    );
  }
  if (!data?.length) return <FetchFeedback>{t("filtersEmpty")}</FetchFeedback>;

  return (
    <div ref={rootRef} className={className}>
      {data.map(renderItem)}
      <div ref={sentinelRef} className={`${feedbackClass} h-px`} aria-hidden />
      {isFetchingNextPage && (
        <LoaderCircle className={`${feedbackClass} mx-auto animate-spin`} />
      )}
      {isFetchNextPageError && (
        <div
          className={`${feedbackClass} flex flex-col items-center gap-1 py-2 text-sm`}
        >
          <span className="text-text-plain">{t("filtersError")}</span>
          <button
            type="button"
            onClick={() => fetchNextPage()}
            className="text-text-danger underline"
          >
            {t("filtersRetry")}
          </button>
        </div>
      )}
    </div>
  );
}
