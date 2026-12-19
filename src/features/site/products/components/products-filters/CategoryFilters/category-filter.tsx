"use client";

import { useTranslations } from "next-intl";

import { useFilterParam } from "@/features/site/products/hooks/use-filter-param";
import { FILTER_KEYS } from "@/features/site/products/lib/constants/filters.constant";

import FilterSection from "../filter-section";
import CategoryList from "./category-list";

export default function CategoryFilter() {
  // Translation
  const t = useTranslations("productFilter");

  // Hooks
  const { value: selectedId, reset } = useFilterParam(FILTER_KEYS.CATEGORY);

  return (
    <FilterSection
      title={t("filterCategory")}
      isActive={!!selectedId}
      onReset={reset}
    >
      {/* On mobile the sidebar sits above the products: reserve the list box to avoid layout shift */}
      <div className="min-h-49.75 lg:min-h-0">
        <CategoryList />
      </div>
    </FilterSection>
  );
}
