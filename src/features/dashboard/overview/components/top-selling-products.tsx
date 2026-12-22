"use client";

import type { RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";

import type { ITopSellingProduct } from "../lib/types/statistics.types";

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
  const t = useTranslations("Overview");
  const locale = useLocale();

  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
    }).format(price)} ${currency}`;

  return (
    <section
      aria-labelledby="top-selling-products-heading"
      className="bg-bg-plain flex h-96 min-w-0 flex-col gap-4 rounded-2xl p-4 sm:h-105 sm:gap-5 sm:p-5 lg:h-111 lg:gap-6 lg:p-6"
    >
      <h2
        id="top-selling-products-heading"
        className="text-text-plain text-lg font-semibold sm:text-xl lg:text-2xl"
      >
        {t("topSellingProducts")}
      </h2>

      <div
        role="group"
        aria-labelledby="top-selling-products-heading"
        tabIndex={0}
        className="focus-visible:ring-ring flex min-h-0 flex-1 scrollbar-none flex-col gap-2 overflow-y-auto rounded-sm focus-visible:ring-2 focus-visible:outline-none"
      >
        {products.length === 0 ? (
          <p className="text-text-soft py-6 text-center text-sm">
            {t("noData")}
          </p>
        ) : (
          <ul className="flex shrink-0 flex-col gap-2">
            {products.map((product, index) => (
              <li
                key={product.productId}
                className={`flex min-w-0 items-center justify-between gap-2 rounded-md px-2 py-2 text-sm font-semibold sm:gap-3 sm:px-2.5 ${
                  index === 0
                    ? "from-overview-rank-gold/25 to-overview-rank-gold/10 bg-linear-to-br"
                    : index === 1
                      ? "from-overview-rank-silver/25 to-overview-rank-silver/10 bg-linear-to-br"
                      : index === 2
                        ? "from-overview-rank-bronze/25 to-overview-rank-bronze/10 bg-linear-to-br"
                        : "bg-bg-muted"
                }`}
              >
                <div className="text-text-plain flex min-w-0 items-center gap-1">
                  <span
                    className="min-w-0 truncate font-semibold"
                    title={product.title}
                  >
                    {product.title}
                  </span>

                  <span className="shrink-0 text-xs font-normal">
                    ({formatPrice(product.unitPrice)})
                  </span>
                </div>

                <p className="shrink-0 text-xs whitespace-nowrap sm:text-sm">
                  <span className="font-bold">{product.totalSales}</span>{" "}
                  {t("sales")}
                </p>
              </li>
            ))}
          </ul>
        )}

        {hasMore && <div ref={sentinelRef} className="h-4 shrink-0" />}
      </div>
    </section>
  );
}
