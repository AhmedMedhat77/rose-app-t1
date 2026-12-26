import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";

import { CategoriesPagination } from "../components/categories-pagination";
import { CategoriesSearch } from "../components/categories-search";
import { CategoriesSection } from "../components/categories-section";
import { TableSearchSkeleton } from "@/shared/skeletons/table-search.skeleton";
import type { CategoriesQueryProps } from "../lib/types/category-management.types";

export default async function CategoriesScreen({
  searchParams,
}: CategoriesQueryProps) {
  const t = await getTranslations("Dashboard");

  return (
    <div className="flex h-full flex-col gap-6">
      <section className="bg-bg-plain w-full rounded-2xl p-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{t("AllCategories")}</h1>
          <Button
            nativeButton={false}
            className="bg-bg-maroon-secondary"
            aria-label={t("add-category")}
            render={<Link href="/dashboard/categories/add" />}
          >
            <Plus aria-hidden="true" className="size-5.5" />
            <span className="hidden md:inline">{t("add-category")}</span>
          </Button>
        </header>

        <SuspenseReveal fallback={<TableSearchSkeleton />}>
          <CategoriesSearch />
        </SuspenseReveal>

        <CategoriesSection searchParams={searchParams} />
      </section>

      <CategoriesPagination searchParams={searchParams} />
    </div>
  );
}
