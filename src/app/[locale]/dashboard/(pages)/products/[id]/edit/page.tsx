import { Suspense } from "react";

import { EditProductScreen } from "@/features/dashboard/products/screens/edit-product.screen";
import { ProductFormSkeleton } from "@/features/dashboard/products/skeletons/product-form.skeleton";

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ProductFormSkeleton />}>
      <EditProductScreen params={params} />
    </Suspense>
  );
}
