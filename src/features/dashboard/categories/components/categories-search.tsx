"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useDebouncedCallback } from "use-debounce";

import { usePathname, useRouter } from "@/i18n/navigation";

import {
  CATEGORY_SEARCH_DEBOUNCE_MS,
  CATEGORY_SEARCH_MAX_LENGTH,
} from "../lib/constants/categories.constant";
import { buildTableSearchQuery } from "@/shared/lib/utils/build-table-search-query.util";
import { TableSearchField } from "@/shared/components/table-search-field";

export function CategoriesSearch() {
  const t = useTranslations("Dashboard");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateSearchQuery = useDebouncedCallback((value: string) => {
    router.replace({
      pathname,
      query: buildTableSearchQuery(searchParams, value),
    });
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
