import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { OverviewScreen } from "@/features/dashboard/overview/screens/overview.screen";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");

  return { title: t("overview") };
}

export default OverviewScreen;
