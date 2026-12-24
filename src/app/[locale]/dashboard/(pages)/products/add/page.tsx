import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { AddProductScreen } from "@/features/dashboard/products/screens/add-product.screen";
import { ProductFormSkeleton } from "@/features/dashboard/products/skeletons/product-form.skeleton";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard");
  return {
    title: t("add-new-product"),
  };
}

export default function AddProductPage() {
  return (
    <Suspense fallback={<ProductFormSkeleton />}>
      <AddProductScreen />
    </Suspense>
  );
}
