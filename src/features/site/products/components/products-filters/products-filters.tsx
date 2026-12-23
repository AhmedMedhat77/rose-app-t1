import CategoryFilter from "./category-filters/category-filter";
import { FiltersDrawer } from "./filters-drawer";
import OccasionFilter from "./occasion-filter/occasion-filter";
import PriceFilter from "./price-filter";
import RatingFilter from "./rating-filter";
import ResetBtn from "./reset-btn";

function Filters() {
  return (
    <aside className="border-border-subtle dark:border-border-soft w-full shrink-0 border-b pb-6 lg:w-72 lg:border-e lg:border-b-0 lg:pe-6 lg:pb-0">
      {/*CategoryFilter*/}
      <CategoryFilter />
      <OccasionFilter />
      <RatingFilter />
      <PriceFilter />
      <ResetBtn />
    </aside>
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
