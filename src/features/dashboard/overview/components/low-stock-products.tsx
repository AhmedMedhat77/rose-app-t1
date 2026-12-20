"use client";

import type { RefObject } from "react";
import { useTranslations } from "next-intl";

import { ILowStockProduct } from "../lib/types/statistics.types";
import { LOW_STOCK_DANGER_LIMIT } from "../lib/constants/statistics.constant";
interface Props {
  products: ILowStockProduct[];
  sentinelRef: RefObject<HTMLDivElement | null>;
  hasMore: boolean;
}

export default function LowStockProducts({
  products,
  sentinelRef,
  hasMore,
}: Props) {
  const t = useTranslations("Overview");

  return (
    <section
      aria-labelledby="low-stock-products-heading"
      className="bg-bg-plain flex h-96 min-w-0 flex-col gap-4 rounded-2xl p-4 sm:h-105 sm:gap-5 sm:p-5 lg:h-111 lg:gap-6 lg:p-6"
    >
      <h2
        id="low-stock-products-heading"
        className="text-text-plain text-lg font-semibold sm:text-xl lg:text-2xl"
      >
        {t("lowStockProducts")}
      </h2>

      <div
        role="group"
        aria-labelledby="low-stock-products-heading"
        tabIndex={0}
        className="focus-visible:ring-ring flex min-h-0 flex-1 scrollbar-none flex-col gap-2 overflow-y-auto rounded-sm focus-visible:ring-2 focus-visible:outline-none"
      >
        {products.length === 0 ? (
          <p className="text-text-soft py-6 text-center text-sm">
            {t("noData")}
          </p>
        ) : (
          <ul className="flex shrink-0 flex-col gap-2">
            {products.map((product) => (
              <li
                key={product.id}
                className="flex min-w-0 items-center justify-between gap-2 border-b pb-2.5 text-xs last:border-b-0 sm:text-sm"
              >
                <p
                  className="text-text-plain min-w-0 flex-1 truncate"
                  title={product.title}
                >
                  {product.title}
                </p>

                <p
                  className={`shrink-0 font-medium whitespace-nowrap ${
                    product.stock <= LOW_STOCK_DANGER_LIMIT
                      ? "text-text-danger"
                      : "text-text-plain"
                  }`}
                >
                  {product.stock} {t("products")}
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
