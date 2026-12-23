"use client";

import { useState } from "react";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";

const STAR_COUNT = 5;
const MAX_RATING = 5;
const ROUND_DOWN_MAX_FRACTION = 0.25;
const HALF_STAR_MAX_FRACTION = 0.75;

export type StarFill = 0 | 0.5 | 1;

export function getRatingStarFills(rating: number): StarFill[] {
  const emptyStars = Array.from({ length: STAR_COUNT }, () => 0 as StarFill);
  if (!Number.isFinite(rating)) return emptyStars;

  const clampedRating = Math.min(MAX_RATING, Math.max(0, rating));
  const wholeStars = Math.floor(clampedRating);
  const fraction = Number((clampedRating - wholeStars).toFixed(2));

  const displayedRating =
    fraction <= ROUND_DOWN_MAX_FRACTION
      ? wholeStars
      : fraction <= HALF_STAR_MAX_FRACTION
        ? wholeStars + 0.5
        : Math.min(wholeStars + 1, MAX_RATING);

  const fullStarCount = Math.floor(displayedRating);
  const hasHalfStar = displayedRating - fullStarCount === 0.5;

  return Array.from({ length: STAR_COUNT }, (_, index) => {
    if (index < fullStarCount) return 1;
    if (index === fullStarCount && hasHalfStar) return 0.5;
    return 0;
  });
}

interface RatingStarsProps {
  rating: number;
  size?: number;
  onRatingChange?: (rating: number) => void;
}

export function RatingStars({
  rating,
  size = 16,
  onRatingChange,
}: RatingStarsProps) {
  // Translation
  const t = useTranslations("Product");

  // State
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  // Variables
  const displayedRating =
    onRatingChange && hoveredRating !== null ? hoveredRating : rating;
  const starFills = getRatingStarFills(displayedRating);

  const stars = starFills.map((fill, index) => {
    // One SVG per star. Only a half star needs the outline + clipped overlay.
    // Product grids render many cards, so every SVG counts toward DOM size.
    const star =
      fill === 0.5 ? (
        <span
          aria-hidden="true"
          className="relative inline-flex shrink-0 items-center"
          style={{ width: size, height: size }}
        >
          <Star
            size={size}
            strokeWidth={1.5}
            className="text-text-rating shrink-0"
          />
          <span className="absolute inset-y-0 inset-s-0 inline-flex w-1/2 items-center overflow-hidden">
            <Star
              size={size}
              strokeWidth={1.5}
              fill="currentColor"
              className="text-text-rating shrink-0"
            />
          </span>
        </span>
      ) : (
        <Star
          aria-hidden="true"
          size={size}
          strokeWidth={1.5}
          fill={fill === 1 ? "currentColor" : "none"}
          className="text-text-rating shrink-0"
        />
      );

    if (!onRatingChange) {
      return (
        <span key={index} className="inline-flex items-center">
          {star}
        </span>
      );
    }

    const starValue = index + 1;

    return (
      <button
        key={index}
        type="button"
        aria-label={t("rateValue", { rating: starValue })}
        aria-pressed={rating === starValue}
        onClick={() => onRatingChange(starValue)}
        onMouseEnter={() => setHoveredRating(starValue)}
        onFocus={() => setHoveredRating(starValue)}
        onBlur={() => setHoveredRating(null)}
        className="focus-visible:ring-ring inline-flex cursor-pointer items-center rounded-xs transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:outline-none"
      >
        {star}
      </button>
    );
  });

  if (onRatingChange) {
    return (
      <span
        className="inline-flex items-center gap-0.5"
        onMouseLeave={() => setHoveredRating(null)}
      >
        {stars}
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={t("ratingValue", { rating: Number(rating.toFixed(1)) })}
      className="inline-flex items-center"
    >
      {stars}
    </span>
  );
}
