"use client";

import { useTranslations } from "next-intl";

import type { IAdminStatistics } from "../lib/types/statistics.types";
// types
interface Props {
  categories: IAdminStatistics["categories"];
}

export default function AllCategories({ categories }: Props) {
  // translations
  const t = useTranslations("Overview");

  return (
    <section className="bg-bg-plain flex h-81.5 flex-col gap-3 overflow-hidden rounded-2xl p-5">
      <h2 className="text-text-plain shrink-0 text-2xl font-semibold">
        {t("allCategories")}
      </h2>

      <div className="flex scrollbar-none flex-col gap-2.5 overflow-y-auto">
        {categories.length === 0 ? (
          <p className="text-text-muted py-6 text-center text-sm">
            {t("noData")}
          </p>
        ) : (
          categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between border-b pb-2.5 text-sm last:border-b-0"
            >
              <p className="text-text-plain max-w-72 truncate">
                {category.title}
              </p>

              <span className="bg-bg-muted text-text-plain shrink-0 rounded-[6px] px-2 py-1 text-sm font-medium">
                {category.productCount} {t("products")}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
