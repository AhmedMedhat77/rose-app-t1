import { AddCategoryForm } from "@/features/dashboard/categories/components/add-category-form";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardCategoryAdd",
  "/dashboard/categories/add",
  { index: false, follow: false },
);

export default async function AddCategory() {
  return <AddCategoryForm />;
}
