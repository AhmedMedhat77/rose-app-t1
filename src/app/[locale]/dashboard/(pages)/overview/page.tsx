import { OverviewScreen } from "@/features/dashboard/overview/screens/overview.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardOverview",
  "/dashboard/overview",
  { index: false, follow: false },
);

export default OverviewScreen;
