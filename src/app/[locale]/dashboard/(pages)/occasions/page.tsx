import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardOccasions",
  "/dashboard/occasions",
  { index: false, follow: false },
);

export default async function DashboardOccasionsPage() {
  const t = await getTranslations("Dashboard");

  return <h1 className="text-2xl font-semibold">{t("occasions")}</h1>;
}
