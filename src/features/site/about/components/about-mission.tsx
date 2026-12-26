import Image from "next/image";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";

import { ABOUT_PROMISES } from "../lib/constants/about.constant";

export function AboutMission() {
  // Translation
  const t = useTranslations("AboutPage");

  return (
    <section
      aria-labelledby="about-mission-title"
      className="grid items-center gap-10 py-16 md:grid-cols-2"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-bg-secondary-fade dark:bg-bg-subtle relative aspect-3/4 overflow-hidden rounded-xl">
          <Image
            src="/images/rose-red-flowers.png"
            alt={t("flowersImageAlt")}
            fill
            sizes="(min-width: 768px) 25vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="bg-bg-primary-fade dark:bg-bg-subtle relative mt-10 aspect-3/4 overflow-hidden rounded-xl">
          <Image
            src="/images/red-gifts.png"
            alt={t("giftsImageAlt")}
            fill
            sizes="(min-width: 768px) 25vw, 45vw"
            className="object-cover"
          />
        </div>
      </div>

      <div>
        <p className="text-soft-pink-500 text-sm font-bold tracking-[0.3em] uppercase rtl:tracking-normal">
          {t("missionLabel")}
        </p>
        <h2
          id="about-mission-title"
          className="text-text-maroon-700 dark:text-text-maroon mt-3 text-3xl font-bold"
        >
          {t("missionTitle")}
        </h2>
        <p className="text-text-default mt-4 leading-7">{t("missionText")}</p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {ABOUT_PROMISES.map((key) => (
            <li
              key={key}
              className="text-text-plain flex items-start gap-3 text-sm"
            >
              <Check
                className="text-text-primary mt-0.5 size-5 shrink-0"
                aria-hidden
              />
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
