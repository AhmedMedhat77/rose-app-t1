"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter } from "@/i18n/navigation";

import {
  PRODUCT_SEARCH_DEBOUNCE_MS,
  PRODUCT_SEARCH_MAX_LENGTH,
} from "../lib/constant/products.constant";
import { buildTableSearchQuery } from "@/shared/lib/utils/build-table-search-query.util";
import { TableSearchField } from "@/shared/components/table-search-field";

export function ProductsSearch() {
  const t = useTranslations("Dashboard");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateSearchQuery = useDebouncedCallback((value: string) => {
    router.replace({
      pathname,
      query: buildTableSearchQuery(searchParams, value),
    });
  }, PRODUCT_SEARCH_DEBOUNCE_MS);

  return (
    <TableSearchField
      placeholder={t("search-products")}
      defaultValue={searchParams.get("search") ?? ""}
      maxLength={PRODUCT_SEARCH_MAX_LENGTH}
      onValueChange={updateSearchQuery}
    />
  );
}
