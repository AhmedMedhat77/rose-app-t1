import ProductsScreen from "@/features/dashboard/products/screens/products.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardProducts",
  "/dashboard/products",
  { index: false, follow: false },
);

export default ProductsScreen;
