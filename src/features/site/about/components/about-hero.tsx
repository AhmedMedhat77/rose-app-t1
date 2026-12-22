import Image from "next/image";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import PopularLabel from "@/shared/components/popular-label";
import { Button } from "@/shared/ui/button";

export function AboutHero() {
  // Translation
  const t = useTranslations("AboutPage");

  return (
    <section className="bg-bg-primary-fade dark:bg-bg-subtle overflow-hidden rounded-xl">
      <div className="grid items-center gap-10 p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="text-soft-pink-500 text-sm font-bold tracking-[0.3em] uppercase rtl:tracking-normal">
            {t("label")}
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl">
            <PopularLabel>{t("title")}</PopularLabel>
          </h1>

          <p className="text-text-default mt-6 max-w-xl text-base leading-7">
            {t("intro")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              render={<Link href="/products" />}
              nativeButton={false}
              className="rounded-xl"
            >
              {t("shopNow")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Button>
            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              variant="outline"
              className="rounded-xl"
            >
              {t("contactUs")}
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div
            aria-hidden
            className="bg-bg-secondary-faint dark:bg-bg-plain absolute inset-6 rounded-full"
          />
          <Image
            src="/images/rose-gift-box.png"
            alt={t("heroImageAlt")}
            fill
            priority
            sizes="(min-width: 768px) 384px, 90vw"
            className="relative object-contain"
          />
        </div>
      </div>
    </section>
  );
}
