"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useDebouncedCallback } from "use-debounce";

import { usePathname, useRouter } from "@/i18n/navigation";

import {
  CATEGORY_SEARCH_DEBOUNCE_MS,
  CATEGORY_SEARCH_MAX_LENGTH,
} from "../lib/constants/categories.constant";
import { buildSearchQuery } from "../lib/utils/build-search-query.util";
import { TableSearchField } from "./table-search-field";

export function CategoriesSearch() {
  // Translation
  const t = useTranslations("Dashboard");

  // Navigation
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Hooks
  const updateSearchQuery = useDebouncedCallback((value: string) => {
    router.replace({ pathname, query: buildSearchQuery(searchParams, value) });
  }, CATEGORY_SEARCH_DEBOUNCE_MS);

  return (
    <TableSearchField
      placeholder={t("search-categories")}
      defaultValue={searchParams.get("search") ?? ""}
      maxLength={CATEGORY_SEARCH_MAX_LENGTH}
      onValueChange={updateSearchQuery}
    />
  );
}
