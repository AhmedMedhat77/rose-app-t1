"use client";

import { useQuery } from "@tanstack/react-query";

import { Pagination } from "@/shared/ui/pagination";
import ProductCard from "@/shared/components/product-card";

import { GetAllProductsParams } from "../lib/types/all-products";
import { getAllProducts } from "../lib/apis/all-products-query";
import { ProductsListSkeleton } from "../skeletons/products-list.skeleton";

import NoItemsFound from "./not-found-items";

interface ProductListProps {
  filters: GetAllProductsParams;
}

export default function ProductList({ filters }: ProductListProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ["products", filters],
    queryFn: () => getAllProducts(filters),
  });

  // Loading State
  if (isLoading) {
    return <ProductsListSkeleton />;
  }

  // Error State
  if (isError) {
    return (
      <section className="flex min-h-80 flex-col items-center justify-center gap-4">
        <p className="text-text-primary text-lg">
          Something went wrong while loading products.
        </p>

        <button
          onClick={() => refetch()}
          disabled={isRefetching}
          className="bg-primary rounded-md px-6 py-2 text-white disabled:opacity-50"
        >
          {isRefetching ? "Retrying..." : "Try Again"}
        </button>
      </section>
    );
  }

  const products = data?.payload.data ?? [];
  const metadata = data?.payload.metadata;

  return (
    <section className="flex flex-col">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.length > 0 ? (
          products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="displayAllProduct"
              imageLoading={index < 3 ? "eager" : "lazy"}
            />
          ))
        ) : (
          <NoItemsFound />
        )}
      </div>

      {metadata && (
        <div className="mt-10">
          <Pagination totalItems={metadata.total} pageSize={metadata.limit} />
        </div>
      )}
    </section>
  );
}
