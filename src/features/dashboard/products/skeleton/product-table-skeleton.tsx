"use client";

import { useTranslations } from "next-intl";

import { Skeleton } from "@/shared/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";

const hideOnMobile = "hidden md:table-cell";

interface ProductsTableSkeletonProps {
  rows?: number;
}

export function ProductsTableSkeleton({
  rows = 10,
}: ProductsTableSkeletonProps) {
  const t = useTranslations("Dashboard");

  return (
    <div role="status" aria-busy="true" aria-label={t("loading-products")}>
      <Table
        containerClassName="max-h-[60vh] overflow-y-auto [&::-webkit-scrollbar]:hidden"
        className="w-full table-fixed"
      >
        <TableHeader className="bg-bg-muted">
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-text-muted text-xs font-medium">
              {t("name")}
            </TableHead>
            <TableHead className="text-text-muted text-xs font-medium">
              {t("col-price")}
            </TableHead>
            <TableHead className="text-text-muted text-xs font-medium">
              {t("col-stock")}
            </TableHead>
            <TableHead
              className={`text-text-muted text-xs font-medium ${hideOnMobile}`}
            >
              {t("col-sales")}
            </TableHead>
            <TableHead
              className={`text-text-muted text-xs font-medium ${hideOnMobile}`}
            >
              {t("col-ratings")}
            </TableHead>
            <TableHead className="w-14 md:w-44" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {Array.from({ length: rows }, (_, i) => (
            <TableRow key={i} className="h-15 border-b hover:bg-transparent">
              <TableCell>
                <Skeleton className="h-4 w-3/4" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-16" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-10" />
              </TableCell>
              <TableCell className={hideOnMobile}>
                <Skeleton className="h-4 w-12" />
              </TableCell>
              <TableCell className={hideOnMobile}>
                <Skeleton className="h-4 w-16" />
              </TableCell>
              <TableCell className="w-14 md:w-44">
                {/* موبايل: أيقونة الـ dropdown */}
                <Skeleton className="ms-auto size-8 rounded-md md:hidden" />
                {/* ديسكتوب: زرار Edit و Delete */}
                <div className="hidden justify-end gap-2 md:flex">
                  <Skeleton className="h-6 w-16 rounded-md" />
                  <Skeleton className="h-6 w-18 rounded-md" />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
