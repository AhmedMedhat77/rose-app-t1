import CategoryFilter from "./CategoryFilters/category-filter";
import { FiltersDrawer } from "./filters-drawer";
import OccasionFilter from "./occasionfilter/occasion-filter";
import PriceFilter from "./price-filter";
import RatingFilter from "./rating-filter";
import ResetBtn from "./reset-btn";

function Filters() {
  return (
    <div className="flex flex-col gap-1">
      <CategoryFilter />
      <OccasionFilter />
      <RatingFilter />
      <PriceFilter />
      <ResetBtn />
    </div>
  );
}

export default function ProductsFilters() {
  return (
    <div className="">
      <aside className="border-border-subtle dark:border-border-soft hidden min-h-30 w-75 shrink-0 border-e pe-6 lg:block">
        <Filters />
      </aside>
      <div className="border-border-subtle flex w-full flex-col justify-center border-y lg:hidden">
        <div className="flex flex-row gap-4">
          <FiltersDrawer>
            <Filters />
          </FiltersDrawer>
        </div>
      </div>
    </div>
  );
}
