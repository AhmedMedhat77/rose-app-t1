"use client";

import { useTranslations } from "next-intl";

import type { IAdminStatistics } from "../lib/types/statistics.types";

interface Props {
  categories: IAdminStatistics["categories"];
}

export default function AllCategories({ categories }: Props) {
  const t = useTranslations("Overview");

  return (
    <section
      aria-labelledby="all-categories-heading"
      className="bg-bg-plain flex h-72 min-w-0 flex-col gap-3 overflow-hidden rounded-2xl p-4 sm:h-76 sm:p-5 lg:h-81.5 lg:gap-3 lg:p-5"
    >
      <h2
        id="all-categories-heading"
        className="text-text-plain shrink-0 text-lg font-semibold sm:text-xl lg:text-2xl"
      >
        {t("allCategories")}
      </h2>

      <div
        role="group"
        aria-labelledby="all-categories-heading"
        tabIndex={0}
        className="focus-visible:ring-ring flex min-h-0 flex-1 scrollbar-none flex-col gap-2 overflow-y-auto rounded-sm focus-visible:ring-2 focus-visible:outline-none sm:gap-2.5"
      >
        {categories.length === 0 ? (
          <p className="text-text-soft py-6 text-center text-sm">
            {t("noData")}
          </p>
        ) : (
          <ul className="flex shrink-0 flex-col gap-2 sm:gap-2.5">
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex min-w-0 items-center justify-between gap-2 border-b pb-2.5 text-xs last:border-b-0 sm:text-sm"
              >
                <p
                  className="text-text-plain min-w-0 flex-1 truncate"
                  title={category.title}
                >
                  {category.title}
                </p>

                <span className="bg-bg-muted text-text-plain shrink-0 rounded-[6px] px-2 py-1 text-xs font-medium whitespace-nowrap sm:text-sm">
                  {category.productCount} {t("products")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
