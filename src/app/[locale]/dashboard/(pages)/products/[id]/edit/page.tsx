import { Suspense } from "react";

import { EditProductScreen } from "@/features/dashboard/products/screens/edit-product.screen";
import { ProductFormSkeleton } from "@/features/dashboard/products/skeletons/product-form.skeleton";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense fallback={<ProductFormSkeleton />}>
      <EditProductScreen id={id} />
    </Suspense>
  );
}
