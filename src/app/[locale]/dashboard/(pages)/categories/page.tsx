import CategoriesTable from "@/features/dashboard/categories/components/categories-table";
import { getCategories } from "@/features/dashboard/categories/lib/api/categories.api";
import { Pagination } from "@/shared/ui/pagination";
import { Button } from "@/shared/ui/button";
import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type CategoriesPageProps = {
  searchParams: Promise<{
    page?: string | string[];
    limit?: string | string[];
    search?: string | string[];
  }>;
};

function parsePositiveInteger(
  value: string | string[] | undefined,
  fallback: number,
): number {
  const parsed = Number(Array.isArray(value) ? value[0] : value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export default async function DashboardCategoriesPage({
  searchParams,
}: CategoriesPageProps) {
  const t = await getTranslations("Dashboard");
  const params = await searchParams;
  const page = parsePositiveInteger(params.page, 1);
  const limit = parsePositiveInteger(params.limit, 12);
  const search = (
    Array.isArray(params.search) ? params.search[0] : params.search
  )?.trim();
  const { data: categories, metadata } = await getCategories({
    page,
    limit,
    ...(search ? { search } : {}),
  });

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="h-full w-full rounded-2xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{t("AllCategories")}</h1>

          <Button
            nativeButton={false}
            variant="primary"
            render={<Link href="/dashboard/categories/add" />}
          >
            <Plus size={22} /> {t("add-category")}
          </Button>
        </div>

        <CategoriesTable data={categories} />
      </div>

      <div className="mb-10">
        {metadata.totalPages > 1 && (
          <Pagination totalItems={metadata.total} pageSize={metadata.limit} />
        )}
      </div>
    </div>
  );
}
