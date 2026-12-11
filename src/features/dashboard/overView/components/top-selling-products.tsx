"use client";

import type { RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ITopSellingProduct } from "../lib/types/statistics.types";
// types
interface Props {
  products: ITopSellingProduct[];
  currency: string;
  sentinelRef: RefObject<HTMLDivElement | null>;
  hasMore: boolean;
}

export default function TopSellingProducts({
  products,
  currency,
  sentinelRef,
  hasMore,
}: Props) {
  // translations
  const t = useTranslations("Overview");
  // hooks
  const locale = useLocale();
  // format price
  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
    }).format(price)} ${currency}`;

  return (
    <section className="bg-bg-plain flex h-111 flex-col gap-6 rounded-2xl p-6">
      <h2 className="text-text-plain text-2xl font-semibold">
        {t("topSellingProducts")}
      </h2>

      <div className="flex scrollbar-none flex-col gap-2.5 overflow-y-auto">
        {products.length === 0 ? (
          <p className="text-muted-foreground py-6 text-center text-sm">
            {t("noData")}
          </p>
        ) : (
          products.map((product, index) => (
            <div
              key={product.productId}
              className={`flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 font-semibold ${
                index === 0
                  ? "bg-linear-to-br from-[#DFAC1640] to-[#DFAC161A]"
                  : index === 1
                    ? "bg-linear-to-br from-[#757F9540] to-[#757F951A]"
                    : index === 2
                      ? "bg-linear-to-br from-[#91440040] to-[#9144001A]"
                      : "bg-bg-muted"
              }`}
            >
              <div className="text-text-plain">
                <span
                  className="inline-block max-w-70 truncate font-semibold"
                  title={product.title}
                >
                  {product.title}
                </span>{" "}
                <span className="ms-1 text-xs">
                  ( {formatPrice(product.unitPrice)} )
                </span>
              </div>

              <p className="shrink-0 whitespace-nowrap">
                <span className="font-bold">{product.totalSales}</span>{" "}
                {t("sales")}
              </p>
            </div>
          ))
        )}

        {hasMore && <div ref={sentinelRef} className="h-4" />}
      </div>
    </section>
  );
}
