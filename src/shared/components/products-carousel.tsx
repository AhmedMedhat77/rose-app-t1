import { Suspense, use } from "react";
import { useTranslations } from "next-intl";
import type { IProduct } from "@/features/products/types/product";
import SectionsTitle from "@/shared/components/SectionsTitle";
import ProductCard from "@/shared/components/product-card-copy";
import { ProductsCarouselErrorBoundary } from "@/shared/components/products-carousel-error-boundary";
import { ProductsCarouselSkeleton } from "@/shared/skeletons/products-carousel.skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/ui/carousel";
import { Button } from "@/shared/ui/button";
import { Link } from "@/i18n/navigation";
import { ArrowRightIcon } from "lucide-react";

const CAROUSEL_NAV_BUTTONS_CLASS =
  "bg-bg-maroon-secondary text-text-inverse hover:bg-bg-primary-saturated dark:bg-bg-maroon dark:text-white dark:hover:text-text-inverse absolute z-20 border-0";

export default function ProductsCarousel({
  title,
  productsList,
}: {
  title?: string;
  productsList: IProduct[] | Promise<IProduct[]>;
}) {
  return (
    <ProductsCarouselErrorBoundary>
      {title && (
        <div className="mb-4 flex justify-start">
          <SectionsTitle mainTitle={title} />
        </div>
      )}
      <Suspense fallback={<ProductsCarouselSkeleton />}>
        <ProductsCarouselSlides productsList={productsList} />
      </Suspense>
    </ProductsCarouselErrorBoundary>
  );
}

function ProductsCarouselSlides({
  productsList,
}: {
  productsList: IProduct[] | Promise<IProduct[]>;
}) {
  const t = useTranslations("ProductsCarousel");

  const products = Array.isArray(productsList)
    ? productsList
    : use(productsList);
  if (products.length === 0) {
    return (
      <div className="flex w-full flex-col items-center gap-2.5">
        <p className="text-lg">{t("empty")}</p>
        <Button
          render={<Link href="/products" />}
          nativeButton={false}
          className="bg-bg-maroon-secondary text-text-inverse min-h-11 w-fit font-normal"
        >
          {t("exploreMore")}
          <ArrowRightIcon className="rtl:rotate-180" />
        </Button>
      </div>
    );
  }

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {products.map((product, index) => (
          <CarouselItem
            key={product.id}
            className="basis-full sm:basis-1/2 lg:basis-1/3"
          >
            <ProductCard product={product} priority={index === 0} />
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className={CAROUSEL_NAV_BUTTONS_CLASS} />
      <CarouselNext className={CAROUSEL_NAV_BUTTONS_CLASS} />
    </Carousel>
  );
}
