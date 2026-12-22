"use client";

import { useState } from "react";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFilterParam } from "../../hooks/use-filter-param";
import { FILTER_KEYS } from "../../lib/constants/filters.constant";
import FilterSection from "./filter-section";

const STARS = [1, 2, 3, 4, 5];

export default function RatingFilter() {
  // Translation
  const t = useTranslations();

  // State
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  // Hooks
  const { value, select, reset } = useFilterParam(FILTER_KEYS.RATING);

  // Variables
  const rating = Number(value) || 0;
  const displayedRating = hoveredRating ?? rating;

  // Functions
  const handleSelect = (next: number) => {
    if (next === rating) reset();
    else select(String(next));
  };

  return (
    <FilterSection
      title={t("productFilter.filtersRating")}
      isActive={rating > 0}
      onReset={reset}
    >
      <div className="flex gap-2" onMouseLeave={() => setHoveredRating(null)}>
        {STARS.map((star) => {
          const fill =
            displayedRating >= star
              ? "full"
              : displayedRating >= star - 0.5
                ? "half"
                : "empty";

          return (
            <div key={star} className="relative h-6.25 w-6.25">
              <Star size={25} color="gold" />

              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  width:
                    fill === "full" ? "100%" : fill === "half" ? "50%" : "0%",
                }}
              >
                <Star size={25} fill="gold" color="gold" />
              </div>

              <button
                type="button"
                aria-label={`${star - 0.5}`}
                onClick={() => handleSelect(star - 0.5)}
                onMouseEnter={() => setHoveredRating(star - 0.5)}
                onFocus={() => setHoveredRating(star - 0.5)}
                onBlur={() => setHoveredRating(null)}
                className="absolute inset-y-0 start-0 w-1/2 cursor-pointer"
              />
              <button
                type="button"
                aria-label={`${star}`}
                onClick={() => handleSelect(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onFocus={() => setHoveredRating(star)}
                onBlur={() => setHoveredRating(null)}
                className="absolute inset-y-0 end-0 w-1/2 cursor-pointer"
              />
            </div>
          );
        })}
      </div>
    </FilterSection>
  );
}
