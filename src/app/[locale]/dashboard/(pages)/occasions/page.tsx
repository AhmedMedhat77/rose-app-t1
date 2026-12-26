import OccasionsScreen from "@/features/dashboard/occasions/screens/occasions.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardOccasions",
  "/dashboard/occasions",
  { index: false, follow: false },
);

export default OccasionsScreen;
