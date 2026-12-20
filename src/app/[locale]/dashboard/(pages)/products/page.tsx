import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardProducts",
  "/dashboard/products",
  { index: false, follow: false },
);

export default async function DashboardProductsPage() {
  const t = await getTranslations("Dashboard");

  return <h1 className="text-2xl font-semibold">{t("products")}</h1>;
}
