import { ProductImage as SharedProductImage } from "@/shared/components/product-image";

interface ProductImageProps {
  image: string;
  title: string;
}

export default function ProductImage({ image, title }: ProductImageProps) {
  return (
    <SharedProductImage
      src={image}
      alt={title}
      loading="eager"
      fetchPriority="high"
      sizes="(max-width: 768px) 100vw, 50vw"
      className="bg-white object-contain object-center"
    />
  );
}
