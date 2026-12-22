"use client";

import { useTranslations } from "next-intl";

import { useFilterParam } from "@/features/site/products/hooks/use-filter-param";
import { FILTER_KEYS } from "@/features/site/products/lib/constants/filters.constant";

import FilterSection from "../filter-section";
import OccasionList from "./occasion-list";

export default function OccasionFilter() {
  // Translation
  const t = useTranslations("productFilter");

  // Hooks
  const { value: selectedId, reset } = useFilterParam(FILTER_KEYS.OCCASION);

  return (
    <FilterSection
      title={t("filtersOccasion")}
      isActive={!!selectedId}
      onReset={reset}
    >
      {/* On mobile the sidebar sits above the products: reserve the list box to avoid layout shift */}
      <div className="min-h-60.5 lg:min-h-0">
        <OccasionList />
      </div>
    </FilterSection>
  );
}
