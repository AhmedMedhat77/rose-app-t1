import { Suspense } from "react";

import { AddProductScreen } from "@/features/dashboard/products/screens/add-product.screen";
import { ProductFormSkeleton } from "@/features/dashboard/products/skeletons/product-form.skeleton";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardProductAdd",
  "/dashboard/products/add",
  { index: false, follow: false },
);

export default function AddProductPage() {
  return (
    <Suspense fallback={<ProductFormSkeleton />}>
      <AddProductScreen />
    </Suspense>
  );
}
