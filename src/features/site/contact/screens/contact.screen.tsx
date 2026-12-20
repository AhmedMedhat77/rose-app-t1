import { useTranslations } from "next-intl";

import PopularLabel from "@/shared/components/popular-label";
import { TeamMemberCard } from "@/shared/components/team-member-card";
import { TEAM_MEMBERS } from "@/shared/lib/constants/team.constant";

import { ContactChannels } from "../components/contact-channels";
import { ContactForm } from "../components/contact-form";

export function ContactScreen() {
  // Translation
  const t = useTranslations("ContactPage");
  const tTeam = useTranslations("Team");

  return (
    <div className="container mx-auto px-4 py-10">
      <header className="bg-bg-primary-fade dark:bg-bg-subtle rounded-xl px-6 py-12 text-center">
        <p className="text-soft-pink-500 text-sm font-bold tracking-[0.3em] uppercase rtl:tracking-normal">
          {t("label")}
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl">
          <PopularLabel>{t("title")}</PopularLabel>
        </h1>
        <p className="text-text-default mx-auto mt-5 max-w-2xl leading-7">
          {t("intro")}
        </p>
      </header>

      <div className="grid gap-8 py-16 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ContactChannels />
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>

      <section aria-labelledby="contact-team-title" className="pb-16">
        <h2
          id="contact-team-title"
          className="text-text-maroon-700 dark:text-text-maroon text-center text-3xl font-bold"
        >
          {tTeam("contactTitle")}
        </h2>
        <p className="text-text-soft mt-3 text-center">
          {tTeam("contactSubtitle")}
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <li key={member.id} className="flex">
              <TeamMemberCard member={member} className="w-full" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
