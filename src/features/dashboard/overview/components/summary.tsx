"use client";

import {
  CircleDollarSign,
  ClipboardList,
  Package,
  ReceiptText,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { IAdminStatistics } from "../lib/types/statistics.types";

// types
interface SummaryProps {
  summary: IAdminStatistics["summary"];
}

export default function Summary({ summary }: SummaryProps) {
  // translations
  const t = useTranslations("Overview");
  // hooks
  const locale = useLocale();
  // format revenue
  const formattedRevenue = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(summary.totalRevenue);

  return (
    <div className="bg-bg-plain grid h-81.5 grid-cols-2 gap-4 rounded-2xl p-6">
      <div className="bg-bg-primary-fade flex flex-col justify-between gap-2 rounded-2xl p-4">
        <Package className="text-text-maroon" size={35} />
        <div className="flex flex-col">
          <span className="text-text-maroon text-2xl font-semibold">
            {summary.totalProducts}
          </span>
          <p className="text-text-plain font-medium">{t("totalProducts")}</p>
        </div>
      </div>

      <div className="bg-bg-info-faint flex flex-col justify-between gap-2 rounded-2xl p-4">
        <ReceiptText className="text-text-info" size={35} />
        <div className="flex flex-col">
          <span className="text-text-info text-2xl font-semibold">
            {summary.totalOrders}
          </span>
          <p className="text-text-plain font-medium">{t("totalOrders")}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-2 rounded-2xl bg-[#753CBF0D] p-4">
        <ClipboardList className="text-[#753CBF]" size={35} />
        <div className="flex flex-col">
          <span className="text-2xl font-semibold text-[#753CBF]">
            {summary.totalCategories}
          </span>
          <p className="text-text-plain font-medium">{t("totalCategories")}</p>
        </div>
      </div>

      <div className="bg-bg-success-fade flex flex-col justify-between gap-2 rounded-2xl p-4">
        <CircleDollarSign className="text-text-success" size={35} />
        <div className="flex flex-col">
          <p className="text-text-success text-2xl font-semibold">
            {formattedRevenue}{" "}
            <span className="text-sm font-medium">{summary.currency}</span>
          </p>
          <p className="text-text-plain font-medium">{t("totalRevenue")}</p>
        </div>
      </div>
    </div>
  );
}
