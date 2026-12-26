import { Link } from "@/i18n/navigation";
import { ProductsCarouselErrorBoundary } from "@/shared/components/products-carousel-error-boundary";
import SectionsTitle from "@/shared/components/sections-title";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import type { IProduct } from "@/shared/lib/types/product";
import { ProductsCarouselSkeleton } from "@/shared/skeletons/products-carousel.skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/ui/carousel";
import { ArrowRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { use } from "react";
import { Button } from "../ui/button";
import ProductCard from "./product-card";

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
      <SuspenseReveal fallback={<ProductsCarouselSkeleton />}>
        <ProductsCarouselSlides productsList={productsList} />
      </SuspenseReveal>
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
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="basis-full sm:basis-1/2 lg:basis-1/3"
          >
            <ProductCard product={product} />
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className={CAROUSEL_NAV_BUTTONS_CLASS} />
      <CarouselNext className={CAROUSEL_NAV_BUTTONS_CLASS} />
    </Carousel>
  );
}
