import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

import { AboutHero } from "../components/about-hero";
import { AboutMission } from "../components/about-mission";
import { AboutTeam } from "../components/about-team";
import { AboutValues } from "../components/about-values";

export function AboutScreen() {
  // Translation
  const t = useTranslations("AboutPage");

  return (
    <div className="container mx-auto px-4 py-10">
      <AboutHero />
      <AboutValues />
      <AboutMission />
      <AboutTeam />

      <section className="bg-bg-inverse dark:bg-bg-muted my-16 flex flex-col items-center gap-5 rounded-xl px-6 py-12 text-center">
        <h2 className="text-text-inverse dark:text-text-plain text-3xl font-bold">
          {t("ctaTitle")}
        </h2>
        <p className="text-text-subtle dark:text-text-soft max-w-xl">
          {t("ctaText")}
        </p>
        <Button
          render={<Link href="/contact" />}
          nativeButton={false}
          variant="secondary"
          className="rounded-xl"
        >
          {t("contactUs")}
        </Button>
      </section>
    </div>
  );
}
