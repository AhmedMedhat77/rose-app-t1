import { getLocale, getTranslations } from "next-intl/server";

import ProductCard from "@/shared/components/product-card-copy";
import { getProducts } from "@/shared/lib/apis/products.api";
import { IProduct } from "@/features/products/types/product";

const PRODUCT_IMAGE_SIZES =
  "(max-width: 639px) calc((90vw - 16px) / 2), (max-width: 1023px) calc((90vw - 32px) / 3), calc((90vw - 48px) / 4)";

type Props = {
  occasionId: string;
};

export default async function MostPopularProducts({ occasionId }: Props) {
  const locale = await getLocale();
  const t = await getTranslations("MostPopular");

  const query = new URLSearchParams({
    sortBy: "mostPopular",
    occasionId,
    limit: "12",
  }).toString();

  const products: IProduct[] = await getProducts(query);

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="w-full min-w-0">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            imageSizes={PRODUCT_IMAGE_SIZES}
          />
        ))}

        {products.length === 0 && <p>{t("noProducts")}</p>}
      </div>
    </div>
  );
}
