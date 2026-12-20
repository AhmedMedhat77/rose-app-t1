import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import CartSide from "@/features/site/cart/components/cart-side";
import Summary from "@/features/site/summary/components/summary";
import ProductsYouMayLike from "@/features/site/products/components/products-you-may-like";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "cart",
    path: "/cart",
    noIndex: true,
  });
}

export default async function CartPage() {
  const t = await getTranslations("Cart");

  return (
    <section className="mx-auto flex w-full flex-col gap-12.5 px-4 py-8 lg:px-20 lg:py-30">
      <h1 className="sr-only">{t("title")}</h1>
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="flex-5">
          <CartSide />
        </div>
        <div className="flex-3">
          <Summary />
        </div>
      </div>
      <div className="flex flex-col gap-6 p-2.5">
        <ProductsYouMayLike />
      </div>
    </section>
  );
}
