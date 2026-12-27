"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cn } from "cn";
import { usePathname, useRouter } from "@/i18n/navigation";

const DEFAULT_PAGE_SIZE = 10;

type PageToken = number | "ellipsis";

export type PaginationChange = {
  page: number;
  limit: number;
  signal: AbortSignal;
};

function parsePositiveInt(value: string | null): number | null {
  if (value == null || !/^\d+$/.test(value)) return null;

  const parsed = Number(value);

  if (!Number.isSafeInteger(parsed) || parsed < 1) return null;

  return parsed;
}

function resolvePageSize(pageSize: number): number {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    return DEFAULT_PAGE_SIZE;
  }

  return pageSize;
}

function getPageItems(current: number, total: number): PageToken[] {
  if (total <= 0) return [];

  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", total];
  }

  if (current >= total - 3) {
    return [1, "ellipsis", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, "ellipsis", current - 1, current, current + 1, "ellipsis", total];
}

function getMobilePageItems(current: number, total: number): PageToken[] {
  if (total <= 0) return [];

  if (total <= 4) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, current, total]);

  // عند الأول أو الآخر نظهر الصفحة المجاورة عشان الشكل ميبقاش ناقص
  if (current === 1) pages.add(2);
  if (current === total) pages.add(total - 1);

  const sorted = [...pages].sort((a, b) => a - b);
  const items: PageToken[] = [];

  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) {
      items.push("ellipsis");
    }
    items.push(value);
  });

  return items;
}

/** Arabic uses Indian digits (٠١٢٣); English keeps Western digits. */
function formatPageNumber(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    numberingSystem: locale === "ar" ? "arab" : "latn",
    useGrouping: false,
  }).format(value);
}

function readQuery(searchParams: URLSearchParams): Record<string, string> {
  const query: Record<string, string> = {};

  searchParams.forEach((value, key) => {
    if (key === "page" || key === "limit") return;

    query[key] = value;
  });

  return query;
}

function Pagination({
  totalItems,
  pageSize = DEFAULT_PAGE_SIZE,
  maxPageSize,
  onChange,
  className,
}: {
  totalItems: number;
  pageSize?: number;
  maxPageSize?: number;
  onChange?: (state: PaginationChange) => void;
  className?: string;
}) {
  const t = useTranslations("pagination");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const onChangeRef = React.useRef(onChange);

  React.useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  const parsedPage = parsePositiveInt(pageParam);
  const parsedLimit = parsePositiveInt(limitParam);
  const effectiveMaxPageSize =
    maxPageSize != null && Number.isInteger(maxPageSize) && maxPageSize >= 1
      ? maxPageSize
      : undefined;
  const rawLimit = parsedLimit ?? resolvePageSize(pageSize);
  const limit =
    effectiveMaxPageSize != null
      ? Math.min(rawLimit, effectiveMaxPageSize)
      : rawLimit;
  const totalPages = totalItems > 0 ? Math.ceil(totalItems / limit) : 0;

  const page = totalPages === 0 ? 1 : Math.min(parsedPage ?? 1, totalPages);

  const items = getPageItems(page, totalPages);
  const mobileItems = getMobilePageItems(page, totalPages);

  const isStart = totalPages === 0 || page <= 1;
  const isEnd = totalPages === 0 || page >= totalPages;

  React.useEffect(() => {
    const pageIsInvalid = pageParam != null && pageParam !== String(page);
    const limitIsInvalid =
      limitParam != null &&
      (parsedLimit == null ||
        (effectiveMaxPageSize != null && parsedLimit > effectiveMaxPageSize));
    if (!pageIsInvalid && !limitIsInvalid) return;

    const query = readQuery(searchParams);

    if (pageParam != null) query.page = String(page);
    if (parsedLimit != null) query.limit = String(limit);
    router.replace({ pathname, query });
  }, [
    effectiveMaxPageSize,
    limit,
    limitParam,
    page,
    pageParam,
    parsedLimit,
    pathname,
    router,
    searchParams,
  ]);

  React.useEffect(() => {
    const controller = new AbortController();

    onChangeRef.current?.({
      page,
      limit,
      signal: controller.signal,
    });

    return () => controller.abort();
  }, [page, limit]);

  function goTo(nextPage: number) {
    if (
      totalPages === 0 ||
      nextPage === page ||
      nextPage < 1 ||
      nextPage > totalPages
    ) {
      return;
    }

    const query = readQuery(searchParams);

    query.page = String(nextPage);
    query.limit = String(limit);

    router.push({ pathname, query });
  }

  function renderPageItems(
    pageItems: PageToken[],
    variant: "mobile" | "desktop",
  ) {
    return pageItems.map((item, index) => {
      const isEllipsis = item === "ellipsis";
      const isActive = item === page;

      return (
        <li
          key={`${variant}-${isEllipsis ? `ellipsis-${index}` : item}`}
          className={variant === "mobile" ? "sm:hidden" : "hidden sm:block"}
        >
          {isEllipsis ? (
            <span
              aria-hidden="true"
              data-slot="pagination-ellipsis"
              className={controlClassName()}
            >
              ...
            </span>
          ) : (
            <PaginationControl
              label={t("page", {
                page: formatPageNumber(item, locale),
              })}
              active={isActive}
              onClick={() => goTo(item)}
            >
              {formatPageNumber(item, locale)}
            </PaginationControl>
          )}
        </li>
      );
    });
  }

  return (
    <nav
      dir={isRtl ? "rtl" : "ltr"}
      role="navigation"
      aria-label={t("label")}
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
    >
      <ul className="flex items-center gap-1 sm:gap-2">
        <li>
          <PaginationControl
            label={t("first")}
            disabled={isStart}
            onClick={() => goTo(1)}
          >
            {isRtl ? (
              <ChevronsRight aria-hidden="true" className="size-4" />
            ) : (
              <ChevronsLeft aria-hidden="true" className="size-4" />
            )}
          </PaginationControl>
        </li>

        <li>
          <PaginationControl
            label={t("previous")}
            disabled={isStart}
            onClick={() => goTo(page - 1)}
          >
            {isRtl ? (
              <ChevronRight aria-hidden="true" className="size-4" />
            ) : (
              <ChevronLeft aria-hidden="true" className="size-4" />
            )}
          </PaginationControl>
        </li>

        {renderPageItems(items, "desktop")}
        {renderPageItems(mobileItems, "mobile")}

        <li>
          <PaginationControl
            label={t("next")}
            disabled={isEnd}
            onClick={() => goTo(page + 1)}
          >
            {isRtl ? (
              <ChevronLeft aria-hidden="true" className="size-4" />
            ) : (
              <ChevronRight aria-hidden="true" className="size-4" />
            )}
          </PaginationControl>
        </li>

        <li>
          <PaginationControl
            label={t("last")}
            disabled={isEnd}
            onClick={() => goTo(totalPages)}
          >
            {isRtl ? (
              <ChevronsLeft aria-hidden="true" className="size-4" />
            ) : (
              <ChevronsRight aria-hidden="true" className="size-4" />
            )}
          </PaginationControl>
        </li>
      </ul>
    </nav>
  );
}

function controlClassName(active = false) {
  return cn(
    "inline-flex size-8 items-center justify-center rounded-lg border text-sm leading-none font-semibold outline-none",
    "focus-visible:ring-2 focus-visible:ring-ring-default",
    "disabled:pointer-events-none disabled:text-text-muted",
    active
      ? "border-transparent bg-bg-primary text-text-inverse hover:bg-bg-primary-saturated"
      : "border-border-muted bg-bg-plain text-text-plain hover:bg-bg-muted",
  );
}

function PaginationControl({
  label,
  active = false,
  disabled = false,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      data-slot="pagination-control"
      className={controlClassName(active)}
    >
      {children}
    </button>
  );
}

export { Pagination };
