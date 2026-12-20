import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { getCategory } from "@/features/dashboard/categories/lib/apis/category-management.api";
import { EditCategoryForm } from "@/features/dashboard/categories/components/edit-category-form";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");

  return { title: t("edit-category-title") };
}

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await getSessionToken();

  const category = session?.accessToken
    ? await getCategory(id, session.accessToken)
    : null;

  if (!category) notFound();

  return <EditCategoryForm category={category} />;
}
