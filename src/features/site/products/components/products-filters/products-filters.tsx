import CategoryFilter from "./category-filters/category-filter";
import OccasionFilter from "./occasion-filter/occasion-filter";
import PriceFilter from "./price-filter";
import RatingFilter from "./rating-filter";
import ResetBtn from "./reset-btn";

export default function ProductsFilters() {
  return (
    <aside className="border-border-subtle dark:border-border-soft w-full shrink-0 border-b pb-6 lg:w-72 lg:border-e lg:border-b-0 lg:pe-6 lg:pb-0">
      {/*CategoryFilter*/}
      <CategoryFilter />
      {/*OccasionFilter*/}
      <OccasionFilter />
      {/*RatingFilter*/}
      <RatingFilter />
      {/*PriceFilter*/}
      <PriceFilter />
      {/*ResetBtn*/}
      <ResetBtn />
    </aside>
  );
}
