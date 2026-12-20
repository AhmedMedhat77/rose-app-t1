import { Suspense } from "react";

import { DashboardProductsList } from "../components/products-list";

export default function ProductsScreen() {
  return (
    <Suspense fallback={<div className="py-10 text-center">Loading...</div>}>
      <DashboardProductsList />
    </Suspense>
  );
}
