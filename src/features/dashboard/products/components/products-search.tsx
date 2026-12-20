"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useDebouncedCallback } from "use-debounce";

import { TableSearchField } from "@/features/dashboard/categories/components/table-search-field";
import { buildSearchQuery } from "@/features/dashboard/categories/lib/utils/build-search-query.util";
import { usePathname, useRouter } from "@/i18n/navigation";

import {
  PRODUCT_SEARCH_DEBOUNCE_MS,
  PRODUCT_SEARCH_MAX_LENGTH,
} from "../lib/constant/products.constant";

export function ProductsSearch() {
  const t = useTranslations("Dashboard");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateSearchQuery = useDebouncedCallback((value: string) => {
    router.replace({
      pathname,
      query: buildSearchQuery(searchParams, value),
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
