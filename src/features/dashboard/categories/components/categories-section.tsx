import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { getCategories } from "../lib/apis/categories.api";
import { getCategoriesQuery } from "../lib/utils/categories-query.util";
import { CategoriesTableSkeleton } from "../skeletons/categories-table.skeleton";
import type { CategoriesQueryProps } from "../types/categories.types";
import { CategoriesTable } from "./categories-table";

async function CategoriesContent({ searchParams }: CategoriesQueryProps) {
  // Translation
  const t = await getTranslations("Dashboard");

  // Variables
  const query = getCategoriesQuery(await searchParams);
  const result = await getCategories(query).catch(() => null);

  if (!result) {
    return (
      <p role="alert" className="text-text-danger py-10 text-center">
        {t("categories-error")}
      </p>
    );
  }

  return <CategoriesTable categories={result.data} />;
}

export function CategoriesSection({ searchParams }: CategoriesQueryProps) {
  return (
    <Suspense fallback={<CategoriesTableSkeleton />}>
      <CategoriesContent searchParams={searchParams} />
    </Suspense>
  );
}
