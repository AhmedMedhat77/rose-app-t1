import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getCategory } from "@/shared/lib/apis/categories.api";
import { EditCategoryForm } from "@/features/dashboard/categories/components/edit-category-form";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/dashboard/categories/update/[id]">): Promise<Metadata> {
  const { id } = await params;
  return pageMetadata(
    "dashboardCategoryEdit",
    `/dashboard/categories/update/${encodeURIComponent(id)}`,
    {
      index: false,
      follow: false,
    },
  )({ params });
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
