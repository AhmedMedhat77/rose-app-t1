import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";

import { cn } from "cn";
import { HeroBadge } from "./hero-badge";
import { HeroSlider } from "./hero-slider";
import { CARDS } from "../../lib/constants/hero.constant";
import Link from "next/link";

const OVERLAY =
  "absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent";
const LIGHT_BUTTON = "w-fit bg-red-50 text-red-800 hover:bg-red-100";
const PANEL_HEIGHT = "h-80 sm:h-96 lg:h-110";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="container flex flex-col gap-4 py-6 sm:gap-6 lg:pt-11 lg:pb-10">
      <div className="grid gap-4 lg:grid-cols-[1fr_3fr] lg:gap-6">
        <div
          className={cn(
            "text-text-inverse dark:text-secondary-foreground relative overflow-hidden rounded-2xl",
            PANEL_HEIGHT,
          )}
        >
          <Image
            src="/images/red-gifts.webp"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            quality={65}
            sizes="(min-width: 1024px) 22vw, 90vw"
            className="h-110 object-cover"
          />
          <div className={OVERLAY} />
          <div className="absolute inset-0 flex flex-col justify-end gap-3 p-4 sm:p-5">
            <HeroBadge>{t("side.badge")}</HeroBadge>
            <h2 className="text-xl leading-snug font-semibold sm:text-2xl">
              {t("side.title")}
            </h2>
            <Button
              type="button"
              render={<Link href="/products" />}
              nativeButton={false}
              className={cn(LIGHT_BUTTON, "min-h-11 px-4")}
            >
              {t("side.button")}
              <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
            </Button>
          </div>
        </div>
        <HeroSlider />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {CARDS.map((card) => (
          <div
            key={card.id}
            className="text-text-inverse dark:text-secondary-foreground relative h-56 overflow-hidden rounded-2xl sm:h-64 lg:h-[16.9rem]"
          >
            <Image
              src={card.image}
              alt=""
              fill
              sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
              className="object-cover"
            />
            <div className={OVERLAY} />
            <div className="absolute inset-0 flex flex-col justify-end gap-2 p-4">
              <HeroBadge>{t(`cards.${card.id}.badge`)}</HeroBadge>
              <h3 className="text-base leading-snug font-semibold sm:text-lg">
                {t(`cards.${card.id}.title`)}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
