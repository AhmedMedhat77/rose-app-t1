"use client";

import Image from "next/image";
import { useFilterParam } from "@/features/site/products/hooks/use-filter-param";
import { FILTER_KEYS } from "@/features/site/products/lib/constants/filters.constant";
import { OccasionSkeleton } from "@/features/site/products/skeletons/occasion.skeleton";
import { useOccasions } from "@/features/site/products/hooks/use-occasions";

import FilterResults from "../filter-results";

export default function OccasionList() {
  const { value: selectedId, select } = useFilterParam(FILTER_KEYS.OCCASION);
  const query = useOccasions();

  return (
    <FilterResults
      query={query}
      skeleton={<OccasionSkeleton />}
      layout="grid"
      className="grid max-h-60.5 scrollbar-none grid-cols-2 gap-2.5 overflow-y-auto [&::-webkit-scrollbar]:hidden"
      renderItem={(el) => {
        const isActive = selectedId === el.id;

        return (
          <button
            key={el.id}
            type="button"
            onClick={() => select(el.id)}
            aria-pressed={isActive}
            className="relative h-18.5 w-full cursor-pointer overflow-hidden rounded-lg"
          >
            {el.image && (
              <Image
                src={el.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                loading="eager"
                className="object-cover"
              />
            )}
            <div
              className={`absolute inset-0 flex items-center justify-center p-2 hover:bg-[linear-gradient(180deg,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.5)_100%)] ${
                isActive
                  ? "bg-[linear-gradient(180deg,rgba(0,0,0,0.1375)_0%,rgba(166,37,42,0.55)_100%)]"
                  : "bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.8)_100%)]"
              }`}
            >
              <p className="text-center text-base font-medium text-white">
                {el.title}
              </p>
            </div>
          </button>
        );
      }}
    />
  );
}
