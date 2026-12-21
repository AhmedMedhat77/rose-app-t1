import BestSellingExploreGift from "./best-selling-explore-gift";
import { getProducts } from "@/shared/lib/apis/products.api";
import ProductsCarousel from "@/shared/components/products-carousel";

export default async function BestSelling() {
  return (
    <div className="container mt-8 flex flex-col gap-6 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <BestSellingExploreGift />

      <div className="relative w-full min-w-0">
        <ProductsCarousel
          productsList={getProducts({ sortBy: "bestSelling" }).then(
            ({ payload }) => payload.data,
          )}
        />
      </div>
    </div>
  );
}
