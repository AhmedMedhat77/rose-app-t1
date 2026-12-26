import { CategoriesScreen } from "@/features/site/collections/screens/categories.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("categories", "/categories");

export default function CategoriesPage() {
  return <CategoriesScreen />;
}
