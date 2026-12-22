import { unstable_rethrow } from "next/navigation";
import { getTranslations } from "next-intl/server";

import Overview from "../components/overview";
import { getAdminStatistics } from "../lib/apis/statistics.api";
import { DEFAULT_STATISTICS_PARAMS } from "../lib/constants/statistics.constant";
import { OverviewPageSkeleton } from "../skeletons/overview-page.skeleton";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";

async function OverviewContent() {
  const initialData = await getAdminStatistics(DEFAULT_STATISTICS_PARAMS)
    .then((result) => result.payload)
    .catch((error: unknown) => {
      unstable_rethrow(error);
      // The client query retries and shows the error state.
      return undefined;
    });

  return <Overview initialData={initialData} />;
}

export async function OverviewScreen() {
  const t = await getTranslations("Dashboard");

  return (
    <>
      <h1 className="sr-only">{t("overview")}</h1>
      <SuspenseReveal fallback={<OverviewPageSkeleton />}>
        <OverviewContent />
      </SuspenseReveal>
    </>
  );
}
