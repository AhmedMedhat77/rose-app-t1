import { getTranslations } from "next-intl/server";

import ProductCard from "@/shared/components/product-card";
import { getProducts } from "@/shared/lib/apis/products.api";

type Props = {
  occasionId: string;
};

export default async function MostPopularProducts({ occasionId }: Props) {
  const t = await getTranslations("mostPopular");

  const query = {
    sortBy: "mostPopular",
    occasionId,
    limit: "12",
  };

  const { payload } = await getProducts(query);
  const products = payload.data;

  return (
    <div className="w-full min-w-0">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

        {products.length === 0 && (
          <p className="text-text-muted col-span-full py-6 text-center">
            {t("noProducts")}
          </p>
        )}
      </div>
    </div>
  );
}
