import { useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import AboutImages from "./about-images";
import { Button } from "@/shared/ui/button";

const FEATURES = ["prices", "quality", "occasion", "delivery"] as const;
export default function AboutSection() {
  const t = useTranslations("About");

  return (
    <section className="container flex flex-col items-center gap-8 py-10 lg:flex-row lg:items-center lg:gap-10 lg:py-16">
      <AboutImages />

      <div className="w-full min-w-0 flex-1">
        <p className="text-soft-pink-500 dark:text-maroon-400 text-sm leading-relaxed font-medium tracking-[0.3em] rtl:tracking-normal">
          {t("label")}
        </p>

        <h2 className="text-maroon-700 dark:text-soft-pink-200 mt-3 text-2xl leading-snug font-bold sm:text-3xl">
          {t("titleStart")}{" "}
          <span className="text-soft-pink-500 dark:text-maroon-400">
            {t("titleHighlight1")}
          </span>{" "}
          {t("titleMiddle")}{" "}
          <span className="text-soft-pink-500 dark:text-maroon-400">
            {t("titleHighlight2")}
          </span>{" "}
          {t("titleEnd")}
        </h2>

        <p className="text-text-soft dark:text-text-muted mt-3 text-sm leading-relaxed sm:text-base">
          {t("description")}
        </p>
        <Button
          render={<Link href="/products" />}
          nativeButton={false}
          className="dark:bg-bg-primary-saturated mt-6 min-h-11 gap-2.5 rounded-xl px-4"
        >
          {t("discover")}
          <ArrowRight className="size-4 rtl:rotate-180" />
        </Button>

        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
          {FEATURES.map((key) => (
            <li
              key={key}
              className="text-text-plain flex items-center gap-3 text-sm"
            >
              <Check className="text-maroon-700 size-5 shrink-0" />
              {t(`features.${key}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
