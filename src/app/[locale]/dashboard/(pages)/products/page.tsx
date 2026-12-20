import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import ProductsScreen from "@/features/dashboard/products/screens/products.screen";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");

  return {
    title: t("AllProducts"),
  };
}

export default ProductsScreen;
