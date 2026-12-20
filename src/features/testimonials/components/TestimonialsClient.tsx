"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { useLocale } from "next-intl";

import { cn } from "cn";

import { ITestimonials } from "../lib/types/testimonials";

type Review = ITestimonials["payload"]["data"][number];

const CARD_WIDTH = "w-[min(21.437rem,78vw)]";

export default function TestimonialsClient({
  allTestimonials,
}: {
  allTestimonials: ITestimonials;
}) {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const reviews = allTestimonials?.payload?.data ?? [];

  if (reviews.length === 0) return null;

  return (
    <section className="bg-bg-primary-fade dark:bg-bg-plain mt-6 w-full overflow-hidden md:mt-10">
      <div
        className={cn(
          "marquee-track flex w-max py-16",
          isArabic ? "animate-marquee-rtl" : "animate-marquee-ltr",
        )}
      >
        <TestimonialSet reviews={reviews} locale={locale} />
        <TestimonialSet reviews={reviews} locale={locale} hidden />
      </div>
    </section>
  );
}

function TestimonialSet({
  reviews,
  locale,
  hidden = false,
}: {
  reviews: Review[];
  locale: string;
  hidden?: boolean;
}) {
  return (
    <div className="flex gap-4 pe-4 sm:gap-12 sm:pe-12" aria-hidden={hidden}>
      {reviews.map((item) => (
        <div key={item.id} className={cn(CARD_WIDTH, "shrink-0")}>
          <TestimonialCard item={item} locale={locale} />
        </div>
      ))}
    </div>
  );
}

function TestimonialCard({ item, locale }: { item: Review; locale: string }) {
  return (
    <article className="shadow-bg-primary-saturated/10 bg-bg-plain relative mt-12 flex min-h-62.5 flex-col rounded-3xl px-5 pt-16 pb-6 text-center shadow-[0_4px_50.5px] sm:px-6">
      <div className="absolute inset-s-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
        <div className="border-border-inverse relative size-24 overflow-hidden rounded-full border-3 sm:size-30">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              unoptimized
              sizes="120px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-semibold text-gray-600">
              {item.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      </div>

      <h3 className="mb-3 text-sm leading-snug font-semibold text-gray-900">
        {item.name}
      </h3>

      <div className="mb-3 flex justify-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={13}
            className={
              index < item.rating
                ? "fill-amber-400 text-amber-400"
                : "text-gray-300"
            }
          />
        ))}
      </div>

      <p className="mb-5 line-clamp-4 min-h-12 text-xs leading-relaxed text-gray-700">
        {item.content}
      </p>

      <p className="text-[10px] leading-relaxed text-gray-400">
        {new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date(item.createdAt))}
      </p>
    </article>
  );
}
