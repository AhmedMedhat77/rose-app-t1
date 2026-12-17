import { IProduct } from "@/features/products/types/product";
import { ProductCardCompound } from "./product-card-compound";

export default async function ProductCard({
  product,
  priority = false,
}: {
  product: IProduct;
  priority?: boolean;
}) {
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
