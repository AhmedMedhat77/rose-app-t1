import ProductCard from "@/shared/components/product-card";
import { getProducts } from "@/shared/lib/apis/products.api";
import { Pagination } from "@/shared/ui/pagination";

import type { GetAllProductsParams } from "../lib/types/all-products";
import NoItemsFound from "./not-found-items";

interface ProductListProps {
  filters: GetAllProductsParams;
}

export default async function ProductList({ filters }: ProductListProps) {
  const { payload } = await getProducts(
    {
      page: filters.page,
      limit: filters.limit,
      categoryId: filters.category,
      occasionId: filters.occasion,
      minRating: filters.rating,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
    },
    { next: { revalidate: 300 } },
  );
  const { data: products, metadata } = payload;

  return (
    <section className="flex flex-col">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
