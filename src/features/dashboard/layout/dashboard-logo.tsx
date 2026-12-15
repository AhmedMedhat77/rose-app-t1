import Image from "next/image";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/cn.util";

import { DASHBOARD_PATH } from "../lib/constants/dashboard-navigation.constant";

interface DashboardLogoProps {
  className: string;
}

export function DashboardLogo({ className }: DashboardLogoProps) {
  // Translation
  const t = useTranslations("Dashboard");

  return (
    <Link href={DASHBOARD_PATH} className={cn("rounded-md", className)}>
      <Image
        src="/images/logo.png"
        alt={t("roseDashboard")}
        width={112}
        height={105}
        sizes="(min-width: 64rem) 112px, 48px"
        className="h-auto w-12 lg:w-28"
        loading="eager"
      />
    </Link>
  );
}
