import { useTranslations } from "next-intl";
import { FEATURES } from "../../constants/hero";

export function FeaturesStrip() {
  const t = useTranslations("Hero.features");

  return (
    <section className="bg-bg-primary-fade dark:bg-bg-plain container mb-8 grid justify-center gap-6 rounded-xl p-6 sm:mb-12 sm:grid-cols-2 sm:justify-start sm:p-10 lg:grid-cols-4">
      {FEATURES.map(({ id, icon: Icon }) => (
        <div key={id} className="flex items-center gap-3 sm:gap-4">
          <span className="bg-maroon-600 text-text-inverse dark:bg-bg-primary-saturated dark:text-bg-plain flex size-12 shrink-0 items-center justify-center rounded-full sm:size-16">
            <Icon className="size-6 sm:size-8" />
          </span>
          <div className="min-w-0">
            <p className="dark:text-bg-primary-saturated text-maroon-600 text-base leading-snug font-semibold sm:text-lg lg:text-xl">
              {t(`${id}.title`)}
            </p>
            <p className="text-text-soft text-sm leading-relaxed">
              {t(`${id}.text`)}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
