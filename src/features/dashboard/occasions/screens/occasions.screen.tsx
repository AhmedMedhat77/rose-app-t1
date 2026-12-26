import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import { TableSearchSkeleton } from "@/shared/skeletons/table-search.skeleton";

import { OccasionsPagination } from "../components/occasions-pagination";
import { OccasionsSearch } from "../components/occasions-search";
import { OccasionsSection } from "../components/occasions-section";
import type { OccasionsQueryProps } from "../lib/types/occasion-management.types";

export default async function OccasionsScreen({
  searchParams,
}: OccasionsQueryProps) {
  const t = await getTranslations("Dashboard");

  return (
    <div className="flex h-full flex-col gap-6">
      <section className="bg-bg-plain w-full rounded-2xl p-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{t("AllOccasions")}</h1>
          <Button
            nativeButton={false}
            className="bg-bg-maroon-secondary"
            aria-label={t("add-occasion")}
            render={<Link href="/dashboard/occasions/add" />}
          >
            <Plus aria-hidden="true" className="size-5.5" />
            <span className="hidden md:inline">{t("add-occasion")}</span>
          </Button>
        </header>

        <SuspenseReveal fallback={<TableSearchSkeleton />}>
          <OccasionsSearch />
        </SuspenseReveal>

        <OccasionsSection searchParams={searchParams} />
      </section>

      <OccasionsPagination searchParams={searchParams} />
    </div>
  );
}
