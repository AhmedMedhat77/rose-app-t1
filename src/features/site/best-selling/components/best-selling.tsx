import BestSellingExploreGift from "./best-selling-explore-gift";
import { getProducts } from "@/shared/lib/apis/products.api";
import ProductsCarousel from "@/shared/components/products-carousel";

// Each card costs DOM and hydration work; 10 fills the carousel at every breakpoint.
const BEST_SELLING_LIMIT = 10;

export default async function BestSelling() {
  return (
    <div className="container mt-8 flex flex-col gap-6 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <BestSellingExploreGift />

      <div className="relative w-full min-w-0">
        <ProductsCarousel
          productsList={getProducts({
            sortBy: "bestSelling",
            limit: BEST_SELLING_LIMIT,
          }).then(({ payload }) => payload.data)}
        />
      </div>
    </div>
  );
}
