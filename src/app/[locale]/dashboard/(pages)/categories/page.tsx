import CategoriesScreen from "@/features/dashboard/categories/screens/categories.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardCategories",
  "/dashboard/categories",
  { index: false, follow: false },
);

export default CategoriesScreen;
