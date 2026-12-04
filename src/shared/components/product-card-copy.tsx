import { IProduct } from "@/features/products/types/product";
import { ProductCardCompound } from "./product-card-compound";

interface ProductCardProps {
  product: IProduct;
  imageSizes?: string;
}

export default async function ProductCard({
  product,
  imageSizes = "308px",
}: ProductCardProps) {
  return (
    <ProductCardCompound>
      <ProductCardCompound.Media product={product} sizes={imageSizes}>
        <ProductCardCompound.WishlistCorner productId={product.id} />
        <ProductCardCompound.Badges product={product} />
      </ProductCardCompound.Media>
      <ProductCardCompound.Details product={product} />
    </ProductCardCompound>
  );
}
