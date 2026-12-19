import Summary from "@/features/site/summary/components/summary";
import ProductsYouMayLike from "@/features/site/products/components/products-you-may-like";
import CheckoutFlow from "@/features/site/checkout/components/checkout-flow";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("checkout", "/checkout", {
  index: false,
});

export default async function CheckoutPage() {
  return (
    <section className="mx-auto flex w-full flex-col gap-12.5 px-20 py-30">
      <div className="flex gap-10">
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
