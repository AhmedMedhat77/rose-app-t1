import Image from "next/image";

import { getFormatter, getLocale, getTranslations } from "next-intl/server";

import NewsletterForm from "@/features/site/newsletter/components/newsletter-form";
import { Link } from "@/i18n/navigation";
import {
  LEGAL_LINKS,
  MAIN_LINKS,
} from "@/shared/lib/constants/navigation.constant";
import { getCurrentYear } from "@/features/site/products/lib/utils/current-year.util";

const FOOTER_LINKS = [...MAIN_LINKS, ...LEGAL_LINKS];

export default async function Footer() {
  // Translations
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Navigation");
  const format = await getFormatter();
  const locale = await getLocale();

  const year = await getCurrentYear(locale);
  return (
    <footer className="bg-bg-inverse dark:bg-bg-muted px-4 py-10 text-zinc-100 md:px-8 lg:px-20">
      <div className="flex flex-col flex-wrap justify-between gap-9 md:flex-row">
        <div className="flex flex-row flex-wrap justify-between gap-4">
          {/* Brand */}
          <div className="mx-auto flex flex-col items-center sm:mx-0">
            <Image
              src="/images/logo.png"
              alt="Rose"
              width={240}
              height={225}
              className="h-auto w-36 sm:w-44 lg:w-60"
            />
            <p className="text-soft-pink-300 text-lg font-semibold">
              {t("brand")}
            </p>
            <p className="text-sm text-zinc-100">{t("rights", { year })}</p>
          </div>
          {/* Links */}
          <nav className="flex flex-col items-start gap-1.5 px-4">
            <h2 className="text-soft-pink-300 text-lg font-semibold">
              {t("discover")}
            </h2>
            <ul className="gap-1.5">
              {FOOTER_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <Link href={href} className="text-base hover:underline">
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* Newsletter */}
        <div className="mx-auto flex w-full max-w-93.75 flex-col gap-5 md:mx-0">
          <div>
            <h2 className="text-soft-pink-300 text-xl font-semibold">
              {t.rich("newsletterTitle", {
                percent: format.number(0.2, {
                  style: "percent",
                  numberingSystem: locale === "ar" ? "arab" : "latn",
                }),
                highlight: (chunks) => (
                  <span className="text-white">{chunks}</span>
                ),
              })}
            </h2>
            <p className="text-text-soft text-sm">{t("newsletterSubtitle")}</p>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </footer>
  );
}
