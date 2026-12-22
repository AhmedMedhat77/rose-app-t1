import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/ui/carousel";
import Image from "next/image";
import { useTranslations } from "next-intl";

type ProductSliderProps = {
  images: string[];
  activeImage: string | null;
  onSetActiveImage: (indx: number) => void;
};

export default function ProductSlider({
  images,
  activeImage,
  onSetActiveImage,
}: ProductSliderProps) {
  const t = useTranslations("Product");

  return (
    <Carousel opts={{ align: "start" }} className="mt-3 px-1">
      <CarouselContent className="-ms-2">
        {images.map((image, idx) => (
          <CarouselItem
            key={`${image}-${idx}`}
            className="basis-1/4 ps-2 sm:basis-1/5"
          >
            <button
              type="button"
              onClick={() => onSetActiveImage(idx)}
              onMouseEnter={() => onSetActiveImage(idx)}
              aria-label={t("viewImage", { number: idx + 1 })}
              aria-pressed={image === activeImage}
              className={`relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl border-2 transition ${image === activeImage ? "border-maroon-600 dark:border-border-primary" : "hover:border-border-primary border-transparent"}`}
            >
              {image ? (
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="bg-bg-muted absolute inset-0 bg-[url(/images/logo.png)] bg-size-[40%] bg-center bg-no-repeat"
                />
              )}
            </button>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        className="inset-s-0"
        aria-label={t("previousImages")}
      />
      <CarouselNext className="inset-e-0" aria-label={t("nextImages")} />
    </Carousel>
  );
}
