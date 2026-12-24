import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

import { ProductsSearch } from "../components/products-search";
import type { ProductsQueryProps } from "@/features/site/products/types/product";
import { ProductsSection } from "../components/products-section";
import { ProductsPagination } from "../components/products-pagination";

export default async function ProductsScreen({
  searchParams,
}: ProductsQueryProps) {
  const t = await getTranslations("Dashboard");

  return (
    <div className="flex h-full flex-col gap-6">
      <section className="bg-bg-plain w-full rounded-2xl p-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{t("AllProducts")}</h1>

          <Button
            nativeButton={false}
            className="bg-bg-maroon-secondary"
            aria-label={t("add-product")}
            render={<Link href="/dashboard/products/add" />}
          >
            <Plus aria-hidden="true" className="size-5.5" />
            <span className="hidden md:inline">{t("add-product")}</span>
          </Button>
        </header>

        <ProductsSearch />

        <ProductsSection searchParams={searchParams} />
      </section>

      <ProductsPagination searchParams={searchParams} />
    </div>
  );
}
