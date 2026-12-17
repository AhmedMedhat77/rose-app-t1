import ProductsFilters from "@/features/products/components/products-filters/products-filters";
import ProductList from "@/features/products/components/products-list";
import { GetAllProductsParams } from "@/features/products/types/allProducts";

interface PropsFilters {
  searchParams: Promise<GetAllProductsParams>;
}

export default async function Products({ searchParams }: PropsFilters) {
  const filters = await searchParams;

  return (
    <div className="container mt-18">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="">
          <ProductsFilters />
        </div>

        <div className="grow">
          <ProductList filters={filters} />
        </div>
      </div>
    </div>
  );
}
