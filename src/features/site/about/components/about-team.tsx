import { useTranslations } from "next-intl";

import { TeamMemberCard } from "@/shared/components/team-member-card";
import { TEAM_MEMBERS } from "@/shared/lib/constants/team.constant";

export function AboutTeam() {
  // Translation
  const t = useTranslations("Team");

  return (
    <section aria-labelledby="about-team-title" className="py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-soft-pink-500 text-sm font-bold tracking-[0.3em] uppercase rtl:tracking-normal">
          {t("label")}
        </p>
        <h2
          id="about-team-title"
          className="text-text-maroon-700 dark:text-text-maroon mt-3 text-3xl font-bold"
        >
          {t("title")}
        </h2>
        <p className="text-text-soft mt-3">
          {t("subtitle", { count: TEAM_MEMBERS.length })}
        </p>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <li key={member.id} className="flex">
            <TeamMemberCard member={member} className="w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
