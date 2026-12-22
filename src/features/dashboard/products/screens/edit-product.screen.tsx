import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { getProductById } from "@/shared/lib/apis/products.api";

import { EditProductForm } from "../components/edit-product-form";
import { getProductSelectStates } from "../lib/utils/product-select-states.util";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function EditProductScreen({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!UUID_PATTERN.test(id)) notFound();

  const [product, { categories, occasions }, t] = await Promise.all([
    getProductById(id, { cache: "no-store" }),
    getProductSelectStates(),
    getTranslations("Dashboard"),
  ]);
  if (!product) notFound();

  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      <h1
        title={product.title}
        className="min-w-0 truncate text-2xl font-semibold"
      >
        {t("edit-product-title", { name: product.title })}
      </h1>
      <EditProductForm
        product={product}
        categories={categories}
        occasions={occasions}
      />
    </div>
  );
}
