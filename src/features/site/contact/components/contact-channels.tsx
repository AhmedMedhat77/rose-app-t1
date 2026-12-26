import type { ReactNode } from "react";

import { useTranslations } from "next-intl";
import { CircleHelp, GitBranch, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import {
  PROJECT_REPO_URL,
  TEAM_CONTACT_EMAIL,
} from "@/shared/lib/constants/team.constant";

interface ChannelCardProps {
  icon: LucideIcon;
  title: string;
  text: string;
  action: ReactNode;
}

function ChannelCard({ icon: Icon, title, text, action }: ChannelCardProps) {
  return (
    <li className="border-border-muted bg-bg-plain dark:bg-bg-subtle shadow-subtle-sm flex gap-4 rounded-xl border p-5">
      <span className="bg-bg-primary-fade text-text-primary flex size-12 shrink-0 items-center justify-center rounded-full">
        <Icon className="size-6" aria-hidden />
      </span>
      <div className="min-w-0 space-y-1">
        <h3 className="text-text-plain font-semibold">{title}</h3>
        <p className="text-text-soft text-sm">{text}</p>
        <div className="text-text-primary text-sm font-medium">{action}</div>
      </div>
    </li>
  );
}

export function ContactChannels() {
  // Translation
  const t = useTranslations("ContactPage");

  return (
    <ul className="space-y-4">
      <ChannelCard
        icon={Mail}
        title={t("emailTitle")}
        text={t("emailText")}
        action={
          <a
            href={`mailto:${TEAM_CONTACT_EMAIL}`}
            dir="ltr"
            className="break-all hover:underline"
          >
            {TEAM_CONTACT_EMAIL}
          </a>
        }
      />
      <ChannelCard
        icon={CircleHelp}
        title={t("faqsTitle")}
        text={t("faqsText")}
        action={
          <Link href="/faqs" className="hover:underline">
            {t("faqsLink")}
          </Link>
        }
      />
      <ChannelCard
        icon={GitBranch}
        title={t("issuesTitle")}
        text={t("issuesText")}
        action={
          <a
            href={`${PROJECT_REPO_URL}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {t("issuesLink")}
          </a>
        }
      />
    </ul>
  );
}
