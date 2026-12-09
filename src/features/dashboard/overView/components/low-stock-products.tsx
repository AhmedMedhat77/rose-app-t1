"use client";

import type { RefObject } from "react";
import { useTranslations } from "next-intl";
import { ILowStockProduct } from "../lib/types/statistics.types";

// types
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
  // translations
  const t = useTranslations("Overview");

  return (
    <section className="bg-bg-plain flex h-111 flex-col gap-6 rounded-2xl p-6">
      <h2 className="text-text-plain text-2xl font-semibold">
        {t("lowStockProducts")}
      </h2>

      <div className="flex scrollbar-none flex-col gap-2.5 overflow-y-auto">
        {products.length === 0 ? (
          <p className="text-text-muted py-6 text-center text-sm">
            {t("noData")}
          </p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between border-b pb-2.5 text-sm last:border-b-0"
            >
              <p
                className="text-text-plain max-w-72 truncate"
                title={product.title}
              >
                {product.title}
              </p>

              <p
                className={`shrink-0 text-sm font-medium whitespace-nowrap ${
                  product.stock <= 5 ? "text-text-danger" : "text-text-plain"
                }`}
              >
                {product.stock} {t("products")}
              </p>
            </div>
          ))
        )}

        {hasMore && <div ref={sentinelRef} className="h-4" />}
      </div>
    </section>
  );
}
