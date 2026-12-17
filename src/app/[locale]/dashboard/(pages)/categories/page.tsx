import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import CategoriesScreen from "@/features/dashboard/categories/screens/categories.screen";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");

  return {
    title: t("AllCategories"),
  };
}

export default CategoriesScreen;
