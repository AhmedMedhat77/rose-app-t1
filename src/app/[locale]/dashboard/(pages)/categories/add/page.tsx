import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AddCategoryForm } from "@/features/dashboard/categories/components/add-category-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");

  return { title: t("add-category") };
}

export default async function AddCategory() {
  return <AddCategoryForm />;
}
