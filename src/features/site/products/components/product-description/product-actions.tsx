import AddToCartButton from "@/shared/components/add-to-cart-button";
import { WishlistButton } from "@/features/site/wishlist/components/wishlist-button";
import { getTranslations } from "next-intl/server";

import type { IProductOverview } from "@/features/site/products/types/product";
import { mapToGuestCartProduct } from "@/features/site/cart/utils/cart-mapper";

interface ProductActionsProps {
  product: IProductOverview;
  quantity?: number;
  disabled?: boolean;
}

export async function ProductActions({
  product,
  quantity = 1,
  disabled = false,
}: ProductActionsProps) {
  const t = await getTranslations("Wishlist");

  return (
    <div className="mt-auto flex flex-col gap-3 pt-3 sm:flex-row">
      <WishlistButton
        productId={product.id}
        className="bg-bg-muted text-text-plain w-full shrink-0 rounded-lg hover:px-0 sm:size-11.5"
        showLabel={false}
      >
        <span className="ms-2 inline sm:hidden">{t("add")}</span>
      </WishlistButton>

      <AddToCartButton
        product={mapToGuestCartProduct(product)}
        quantity={quantity}
        disabled={disabled}
        variant="full"
        className="h-11.5 min-w-0 sm:flex-1"
      />
    </div>
  );
}
