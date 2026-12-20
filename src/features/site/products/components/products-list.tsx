import { Pagination } from "@/shared/ui/pagination";
import ProductCard from "@/shared/components/product-card";
import { getProducts } from "@/shared/lib/apis/products.api";
import type { IProductListParams } from "../types/product";

import NoItemsFound from "./not-found-items";

interface ProductListProps {
  filters: IProductListParams;
}

export default async function ProductList({ filters }: ProductListProps) {
  const {
    payload: { data: products, metadata },
  } = await getProducts(filters, { cache: "no-store" });

  return (
    <section className="mb-10 flex w-full flex-col justify-between">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <NoItemsFound />
        )}
      </div>

      <div className="mt-10">
        <Pagination totalItems={metadata.total} pageSize={metadata.limit} />
      </div>
    </section>
  );
}
