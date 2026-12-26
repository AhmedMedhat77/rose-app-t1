"use client";

import { Button } from "@/shared/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/shared/ui/carousel";
import { cn } from "cn";
import { SLIDES } from "../../lib/constants/hero.constant";
import Link from "next/link";
const LIGHT_BUTTON =
  "w-fit bg-bg-danger-fade text-red-800 hover:bg-bg-danger-faint dark:bg-maroon-50";
export function HeroSlider() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true, direction: locale === "ar" ? "rtl" : "ltr" }}
      className="relative"
    >
      <CarouselContent>
        {SLIDES.map((slide) => (
          <CarouselItem key={slide.id}>
            <div className="text-text-inverse dark:text-secondary-foreground relative h-80 overflow-hidden rounded-2xl sm:h-96 lg:h-110">
              <Image
                src={slide.image}
                alt={t(`slides.${slide.id}.title`)}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 70vw, 90vw"
                className="h-[27.4rem] object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent rtl:bg-linear-to-l" />
              <div className="absolute inset-s-4 inset-e-4 bottom-20 flex max-w-xl flex-col justify-end gap-2 sm:inset-s-8 lg:inset-e-36 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2">
                <h2 className="text-2xl leading-snug font-semibold sm:text-3xl lg:text-4xl">
                  {t(`slides.${slide.id}.title`)}
                </h2>
                <p className="text-sm leading-relaxed sm:text-base">
                  {t(`slides.${slide.id}.subtitle`)}
                </p>
                <Button
                  type="button"
                  render={<Link href="/products" />}
                  nativeButton={false}
                  className={cn(LIGHT_BUTTON, "min-h-11 px-4")}
                >
                  {t("buy")}
                </Button>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="absolute inset-e-3 top-3 flex gap-2 sm:inset-e-8 sm:top-7">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={t("slides.goToSlide", { number: i + 1 })}
            className={`h-2.5 cursor-pointer rounded-full ${i === current ? "bg-bg-danger-saturated w-9" : "bg-bg-plain w-2.5"}`}
          />
        ))}
      </div>

      <div className="bg-bg-primary-fade dark:bg-maroon-50 absolute inset-e-4 bottom-4 flex h-11 items-center rounded-full sm:inset-e-8 sm:bottom-7">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => api?.scrollPrev()}
          aria-label={t("slides.previousSlide")}
          className="bg-transparent hover:bg-transparent"
        >
          <ChevronLeft className="text-maroon-700 size-6 rtl:rotate-180" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => api?.scrollNext()}
          aria-label={t("slides.nextSlide")}
          className="bg-transparent hover:bg-transparent"
        >
          <ChevronRight className="text-maroon-700 size-6 rtl:rotate-180" />
        </Button>
      </div>
    </Carousel>
  );
}
