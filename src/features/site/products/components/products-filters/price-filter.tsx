"use client";

import { useId } from "react";
import { Input } from "@/shared/ui/input";
import { useTranslations } from "next-intl";
import { usePriceFilter } from "../../hooks/use-price-filter";
import FilterSection from "./filter-section";

export default function PriceFilter() {
  // Translation
  const t = useTranslations();

  // Hooks
  const { min, max, setField, reset, isActive, errorField } = usePriceFilter();

  // Variables
  const errorId = useId();

  return (
    <FilterSection
      title={t("productFilter.filtersPrice")}
      isActive={isActive}
      onReset={reset}
    >
      <div className="grid grid-cols-2 gap-3">
        {/*input from */}
        <label className="flex flex-col gap-1.5">
          <span className="text-text-plain text-sm font-medium">
            {t("productFilter.filtersPriceFrom")}
          </span>
          <Input
            className="text text-text-plain w-33.75"
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={min}
            onChange={(e) => setField("min", e.target.value)}
            aria-invalid={errorField === "min"}
            aria-describedby={errorField === "min" ? errorId : undefined}
          />
        </label>
        {/*input to */}
        <label className="flex flex-col gap-1.5">
          <span className="text-text-plain text-sm font-medium">
            {t("productFilter.filtersPriceTo")}
          </span>
          <Input
            className="text-text-plain w-33.75"
            type="text"
            inputMode="numeric"
            value={max}
            placeholder="1000000"
            onChange={(e) => setField("max", e.target.value)}
            aria-invalid={errorField === "max"}
            aria-describedby={errorField === "max" ? errorId : undefined}
          />
        </label>
      </div>
      {/*message error */}
      <div className="mt-1.5 min-h-5">
        {errorField && (
          <p id={errorId} role="alert" className="text-text-danger text-xs">
            {t("productFilter.filtersPriceError")}
          </p>
        )}
      </div>
    </FilterSection>
  );
}
