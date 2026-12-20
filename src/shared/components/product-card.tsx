import type { IProduct } from "@/features/site/products/types/product";
import { ProductCardCompound } from "./product-card-compound";

interface ProductCardProps {
  product: IProduct;
  priority?: boolean;
}

/** Renders the shared product card with wishlist toggle, badges, and pricing. */
export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  return (
    <ProductCardCompound>
      <ProductCardCompound.Media product={product} priority={priority}>
        <ProductCardCompound.WishlistCorner productId={product.id} />
        <ProductCardCompound.Badges product={product} />
      </ProductCardCompound.Media>
      <ProductCardCompound.Details product={product} />
    </ProductCardCompound>
  );
}
