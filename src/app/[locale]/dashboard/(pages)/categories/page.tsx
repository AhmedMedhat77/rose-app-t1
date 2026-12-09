import { getTranslations } from "next-intl/server";

export default async function DashboardCategoriesPage() {
  const t = await getTranslations("Dashboard");

  return <h1 className="text-2xl font-semibold">{t("categories")}</h1>;
}
