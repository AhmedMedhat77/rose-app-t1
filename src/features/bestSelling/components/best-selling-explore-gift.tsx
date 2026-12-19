"use client";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { ArrowRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";

export default function BestSellingExploreGift() {
  const t = useTranslations();

  return (
    <div className="flex w-full flex-col gap-6 lg:h-[22.4rem] lg:w-72 lg:shrink-0 lg:justify-between">
      <div>
        <p className="text-text-secondary text-base leading-relaxed font-bold tracking-[0.2em] uppercase rtl:tracking-normal">
          {t("bestSelling.label")}
        </p>
        <h2 className="text-text-primary mt-2 text-2xl leading-snug font-bold sm:text-3xl">
          <span className="text-text-secondary">
            {t("bestSelling.title.highlight")}
          </span>{" "}
          {t("bestSelling.title.text")}{" "}
          <span className="text-text-secondary">
            {t("bestSelling.title.chosen")}
          </span>{" "}
          {t("bestSelling.title.now")}
        </h2>
        <p className="text-text-soft mt-3 text-base leading-relaxed">
          {t("bestSelling.description")}
        </p>
      </div>

      <Button
        render={<Link href="/products" />}
        nativeButton={false}
        className="bg-bg-maroon-secondary text-text-inverse min-h-11 w-fit font-normal"
      >
        {t("bestSelling.exploreGift")}
        <ArrowRightIcon className="rtl:rotate-180" />
      </Button>
    </div>
  );
}
