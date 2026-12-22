import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";

import { cn } from "cn";
import type { TeamMember } from "@/shared/lib/constants/team.constant";

interface TeamMemberCardProps {
  member: TeamMember;
  className?: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function TeamMemberCard({ member, className }: TeamMemberCardProps) {
  // Translation
  const t = useTranslations("Team");

  return (
    <article
      className={cn(
        "border-border-muted bg-bg-plain dark:bg-bg-subtle flex flex-col items-center gap-4 rounded-xl border p-6 text-center",
        "shadow-subtle-sm hover:border-border-primary-faint hover:shadow-soft transition-shadow",
        className,
      )}
    >
      <span
        aria-hidden
        className="bg-bg-primary-fade text-text-primary ring-border-primary-faint flex size-20 items-center justify-center rounded-full text-2xl font-bold ring-2"
      >
        {getInitials(member.name)}
      </span>

      <div className="space-y-1">
        <h3 className="text-text-plain text-lg font-semibold" dir="ltr">
          {member.name}
        </h3>
        <p className="text-text-soft text-sm">{t("role")}</p>
      </div>

      <div className="mt-auto flex flex-col items-center gap-2 text-sm">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            dir="ltr"
            className="text-text-primary flex items-center gap-2 hover:underline"
          >
            <Mail className="size-4 shrink-0" aria-hidden />
            <span>
              {member.email.split("@")[0]}
              <wbr />@{member.email.split("@")[1]}
            </span>
          </a>
        )}

        {member.github && (
          <a
            href={`https://github.com/${member.github}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("github", { name: member.name })}
            dir="ltr"
            className="text-text-default hover:text-text-primary flex items-center gap-2 hover:underline"
          >
            <GithubIcon className="size-4 shrink-0" />
            <span>@{member.github}</span>
          </a>
        )}
      </div>
    </article>
  );
}
