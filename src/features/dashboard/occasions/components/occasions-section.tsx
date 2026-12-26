import { getTranslations } from "next-intl/server";

import { RetryButton } from "@/shared/components/retry-button";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import { DataTableSkeleton } from "@/shared/skeletons/data-table.skeleton";

import type { OccasionsQueryProps } from "../lib/types/occasion-management.types";
import {
  getDashboardOccasions,
  getOccasionsQuery,
} from "../lib/utils/occasions-query.util";
import { OccasionsTable } from "./occasions-table";

async function OccasionsContent({ searchParams }: OccasionsQueryProps) {
  const t = await getTranslations("Dashboard");
  const query = getOccasionsQuery(await searchParams);
  const result = await getDashboardOccasions(query).catch(() => null);

  if (!result) {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <p role="alert" className="text-text-danger text-center">
          {t("occasions-error")}
        </p>
        <RetryButton label={t("retry")} />
      </div>
    );
  }

  return <OccasionsTable occasions={result.data} />;
}

export function OccasionsSection({ searchParams }: OccasionsQueryProps) {
  return (
    <SuspenseReveal fallback={<DataTableSkeleton />}>
      <OccasionsContent searchParams={searchParams} />
    </SuspenseReveal>
  );
}
