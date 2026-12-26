"use client";

import Image from "next/image";
import { useCategories } from "@/features/site/products/hooks/use-categories";
import { useFilterParam } from "@/features/site/products/hooks/use-filter-param";
import { FILTER_KEYS } from "@/features/site/products/lib/constants/filters.constant";
import CategorySkeleton from "@/features/site/products/skeletons/category.skeleton";

import FilterResults from "../filter-results";

export default function CategoryList() {
  const { value: selectedId, select } = useFilterParam(FILTER_KEYS.CATEGORY);
  const query = useCategories();

  return (
    <FilterResults
      query={query}
      skeleton={<CategorySkeleton />}
      layout="list"
      className="flex max-h-49.75 scrollbar-none flex-col gap-2.5 overflow-y-auto [&::-webkit-scrollbar]:hidden"
      renderItem={(el) => {
        const isActive = selectedId === el.id;
        return (
          <button
            key={el.id}
            type="button"
            onClick={() => select(el.id)}
            aria-pressed={isActive}
            className={`flex h-7 shrink-0 cursor-pointer items-center gap-2.5 rounded-sm hover:bg-zinc-300 hover:dark:bg-zinc-600 ${isActive ? "bg-bg-primary-fade dark:bg-secondary-faint" : "bg-bg-soft"}`}
          >
            <div
              className={`flex h-full w-9 items-center justify-center rounded-s-sm hover:dark:bg-zinc-500 ${isActive ? "bg-maroon-600 dark:bg-bg-primary" : "bg-bg-default dark:bg-zinc-500"}`}
            >
              {el.image && (
                <Image
                  src={el.image}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 object-contain"
                />
              )}
            </div>
            <span className="text-text-plain text-sm font-medium">
              {el.title}
            </span>
          </button>
        );
      }}
    />
  );
}
