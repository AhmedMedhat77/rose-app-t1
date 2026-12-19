import CartSide from "@/features/site/cart/components/cart-side";
import Summary from "@/features/site/summary/components/summary";
import ProductsYouMayLike from "@/features/site/products/components/products-you-may-like";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("cart", "/cart", { index: false });

export default async function CartPage() {
  return (
    <section className="mx-auto flex w-full flex-col gap-12.5 px-4 py-8 lg:px-20 lg:py-30">
      <div className="flex flex-col gap-10 xl:flex-row">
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
