import AddToCartButton from "@/shared/components/add-to-cart-button";
import { WishlistButton } from "@/features/site/wishlist/components/wishlist-button";

import type { IProductOverview } from "@/features/site/products/types/product";
import { mapToGuestCartProduct } from "@/features/site/cart/utils/cart-mapper";

// types
interface ProductActionsProps {
  product: IProductOverview;
  quantity?: number;
  disabled?: boolean;
}

export function ProductActions({
  product,
  quantity = 1,
  disabled = false,
}: ProductActionsProps) {
  return (
    <div className="mt-auto flex gap-3 pt-3">
      <WishlistButton
        productId={product.id}
        className="h-11.5 w-12.25 rounded-lg text-zinc-900 hover:px-0"
        showLabel={false}
      />

      <AddToCartButton
        product={mapToGuestCartProduct(product)}
        quantity={quantity}
        disabled={disabled}
        variant="full"
        className="h-11.5 w-full"
      />
    </div>
  );
}
