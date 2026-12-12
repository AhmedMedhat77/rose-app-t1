"use client";

import {
  CircleDollarSign,
  ClipboardList,
  Package,
  ReceiptText,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { IAdminStatistics } from "../lib/types/statistics.types";
// types
interface SummaryProps {
  summary: IAdminStatistics["summary"];
}

export default function Summary({ summary }: SummaryProps) {
  // translations
  const t = useTranslations("Overview");
  // hooks
  const locale = useLocale();
  // formater
  const formattedRevenue = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(summary.totalRevenue);

  return (
    <div className="bg-bg-plain grid h-72 min-w-0 grid-cols-2 gap-3 rounded-2xl p-4 sm:h-76 sm:gap-4 sm:p-5 lg:h-81.5 lg:p-6">
      {/* Total Products */}
      <div className="bg-bg-primary-fade flex min-w-0 flex-col justify-between rounded-xl p-3 sm:rounded-2xl sm:p-4">
        <Package className="text-text-maroon size-7 sm:size-8 lg:size-9" />

        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-text-maroon text-xl font-semibold sm:text-2xl">
            {summary.totalProducts}
          </span>
          <p className="text-text-plain text-xs font-medium sm:text-sm lg:text-base">
            {t("totalProducts")}
          </p>
        </div>
      </div>

      {/* Total Orders */}
      <div className="bg-bg-info-faint flex min-w-0 flex-col justify-between rounded-xl p-3 sm:rounded-2xl sm:p-4">
        <ReceiptText className="text-text-info size-7 sm:size-8 lg:size-9" />

        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-text-info text-xl font-semibold sm:text-2xl">
            {summary.totalOrders}
          </span>
          <p className="text-text-plain text-xs font-medium sm:text-sm lg:text-base">
            {t("totalOrders")}
          </p>
        </div>
      </div>

      {/* Total Categories */}
      <div className="bg-overview-category/5 flex min-w-0 flex-col justify-between rounded-xl p-3 sm:rounded-2xl sm:p-4">
        <ClipboardList className="text-overview-category size-7 sm:size-8 lg:size-9" />

        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-overview-category text-xl font-semibold sm:text-2xl">
            {summary.totalCategories}
          </span>
          <p className="text-text-plain text-xs font-medium sm:text-sm lg:text-base">
            {t("totalCategories")}
          </p>
        </div>
      </div>

      {/* Total Revenue */}
      <div className="bg-bg-success-fade flex min-w-0 flex-col justify-between rounded-xl p-3 sm:rounded-2xl sm:p-4">
        <CircleDollarSign className="text-text-success size-7 sm:size-8 lg:size-9" />

        <div className="flex min-w-0 flex-col gap-1">
          <p
            className="text-text-success truncate text-lg font-semibold sm:text-xl lg:text-2xl"
            title={`${formattedRevenue} ${summary.currency}`}
          >
            {formattedRevenue}{" "}
            <span className="text-xs font-medium sm:text-sm">
              {summary.currency}
            </span>
          </p>

          <p className="text-text-plain text-xs font-medium sm:text-sm lg:text-base">
            {t("totalRevenue")}
          </p>
        </div>
      </div>
    </div>
  );
}
