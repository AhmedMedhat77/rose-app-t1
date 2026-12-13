import { redirect } from "@/i18n/navigation";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;

  redirect({ href: `/dashboard/categories/${id}/update`, locale });
}
