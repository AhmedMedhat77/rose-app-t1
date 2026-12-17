import { notFound } from "next/navigation";

import { getCategory } from "@/features/dashboard/categories/lib/apis/categories.api";
import { EditCategoryForm } from "@/features/dashboard/categories/components/edit-category-form";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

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
