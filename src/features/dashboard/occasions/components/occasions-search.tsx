"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useDebouncedCallback } from "use-debounce";

import { usePathname, useRouter } from "@/i18n/navigation";
import { TableSearchField } from "@/shared/components/table-search-field";
import { buildTableSearchQuery } from "@/shared/lib/utils/build-table-search-query.util";

import {
  OCCASION_SEARCH_DEBOUNCE_MS,
  OCCASION_SEARCH_MAX_LENGTH,
} from "../lib/constants/occasions.constant";

export function OccasionsSearch() {
  const t = useTranslations("Dashboard");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateSearchQuery = useDebouncedCallback((value: string) => {
    router.replace({
      pathname,
      query: buildTableSearchQuery(searchParams, value),
    });
  }, OCCASION_SEARCH_DEBOUNCE_MS);

  return (
    <TableSearchField
      placeholder={t("search-occasions")}
      defaultValue={searchParams.get("search") ?? ""}
      maxLength={OCCASION_SEARCH_MAX_LENGTH}
      onValueChange={updateSearchQuery}
    />
  );
}
