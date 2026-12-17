import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";

import { authOptions } from "@/auth";
import { getCategory } from "@/features/dashboard/categories/lib/apis/categories.api";
import { EditCategoryForm } from "@/features/dashboard/categories/components/edit-category-form";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await getServerSession(authOptions);

  const category = session?.accessToken
    ? await getCategory(id, session.accessToken)
    : null;

  if (!category) notFound();

  return <EditCategoryForm category={category} />;
}
