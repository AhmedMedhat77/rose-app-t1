import { getTranslations } from "next-intl/server";

import { RetryButton } from "@/shared/components/retry-button";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";

import { getCategories } from "../lib/apis/categories.api";
import { getCategoriesQuery } from "../lib/utils/categories-query.util";
import { CategoriesTableSkeleton } from "../skeletons/categories-table.skeleton";
import type { CategoriesQueryProps } from "../types/categories.types";
import { CategoriesTable } from "./categories-table";

async function CategoriesContent({ searchParams }: CategoriesQueryProps) {
  const t = await getTranslations("Dashboard");

  const query = getCategoriesQuery(await searchParams);
  const result = await getCategories(query).catch(() => null);

  if (!result) {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <p role="alert" className="text-text-danger text-center">
          {t("categories-error")}
        </p>
        <RetryButton label={t("retry")} />
      </div>
    );
  }

  return <CategoriesTable categories={result.data} />;
}

export function CategoriesSection({ searchParams }: CategoriesQueryProps) {
  return (
    <SuspenseReveal fallback={<CategoriesTableSkeleton />}>
      <CategoriesContent searchParams={searchParams} />
    </SuspenseReveal>
  );
}
