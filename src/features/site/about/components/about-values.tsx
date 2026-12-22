import { useTranslations } from "next-intl";

import { ABOUT_VALUES } from "../lib/constants/about.constant";

export function AboutValues() {
  // Translation
  const t = useTranslations("AboutPage");

  return (
    <section aria-labelledby="about-values-title" className="py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-soft-pink-500 text-sm font-bold tracking-[0.3em] uppercase rtl:tracking-normal">
          {t("valuesLabel")}
        </p>
        <h2
          id="about-values-title"
          className="text-text-maroon-700 dark:text-text-maroon mt-3 text-3xl font-bold"
        >
          {t("valuesTitle")}
        </h2>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT_VALUES.map(({ id, icon: Icon }) => (
          <li
            key={id}
            className="border-border-muted bg-bg-plain dark:bg-bg-subtle shadow-subtle-sm rounded-xl border p-6"
          >
            <span className="bg-maroon-600 text-text-inverse dark:bg-bg-primary-saturated dark:text-bg-plain flex size-14 items-center justify-center rounded-full">
              <Icon className="size-7" aria-hidden />
            </span>
            <h3 className="text-text-plain mt-5 text-lg font-semibold">
              {t(`${id}Title`)}
            </h3>
            <p className="text-text-soft mt-2 text-sm leading-6">
              {t(`${id}Text`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
