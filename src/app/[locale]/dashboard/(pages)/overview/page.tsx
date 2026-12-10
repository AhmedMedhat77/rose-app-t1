import { getTranslations } from "next-intl/server";

export default async function DashboardOverviewPage() {
  const t = await getTranslations("Dashboard");

  return <h1 className="text-2xl font-semibold">{t("overview")}</h1>;
}
