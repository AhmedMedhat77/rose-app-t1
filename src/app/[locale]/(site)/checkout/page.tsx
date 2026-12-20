import type { Metadata } from "next";

import CheckoutFlow from "@/features/site/checkout/components/checkout-flow";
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
    pageKey: "checkout",
    path: "/checkout",
    noIndex: true,
  });
}

export default async function CheckoutPage() {
  return (
    <section className="mx-auto flex w-full flex-col gap-12.5 px-4 py-8 sm:px-8 lg:px-20 lg:py-30">
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="flex-5">
          {/* Checkout Stepper */}
          <CheckoutFlow />
        </div>
        <div className="flex-3">
          <Summary variant="readonly" />
        </div>
      </div>
      <div className="flex flex-col gap-6 p-2.5">
        {/* Product you may like */}
        <ProductsYouMayLike />
      </div>
    </section>
  );
}
