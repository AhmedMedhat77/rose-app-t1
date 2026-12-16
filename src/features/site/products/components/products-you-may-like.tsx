import { getTranslations } from "next-intl/server";
import { getProducts } from "@/shared/lib/apis/products.api";
import ProductsCarousel from "@/shared/components/products-carousel";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";

const TOP_RATED_LIMIT = 8;
const TOP_RATED_QUERY = {
  page: 1,
  limit: TOP_RATED_LIMIT,
  sortBy: "rating",
  sortOrder: "desc",
};

export default async function ProductsYouMayLike() {
  const t = await getTranslations("Cart");

  const products = getProducts(TOP_RATED_QUERY, {
    next: { revalidate: 300, tags: [PRODUCTS_TAG] },
  }).then(({ payload }) => payload.data);

  return (
    <ProductsCarousel title={t("productYouMayLike")} productsList={products} />
  );
}
