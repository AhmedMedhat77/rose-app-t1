import { Suspense } from "react";

import { DashboardProductsList } from "../components/dashboard-products-list";
import { ProductsTableSkeleton } from "../skeleton/product-table-skeleton";

export default function ProductsScreen() {
  return (
    <Suspense fallback={<ProductsTableSkeleton />}>
      <DashboardProductsList />
    </Suspense>
  );
}
