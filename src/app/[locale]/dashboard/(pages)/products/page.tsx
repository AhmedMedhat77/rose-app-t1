import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");

  return { title: t("products") };
}

export default async function DashboardProductsPage() {
  const t = await getTranslations("Dashboard");

  return <h1 className="text-2xl font-semibold">{t("products")}</h1>;
}
