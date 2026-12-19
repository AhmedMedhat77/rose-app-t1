import { Flower } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/cn.util";
import { buttonVariants } from "@/shared/ui/button";

import { DashboardLogo } from "./dashboard-logo";
import { DashboardNavigation } from "./dashboard-navigation";
import { DashboardUserMenu } from "./dashboard-user-menu";

export function DashboardSidebar() {
  // Translation
  const t = useTranslations("Dashboard");

  return (
    <aside
      aria-label={t("dashboard")}
      className="border-border-subtle bg-bg-plain sticky top-0 hidden h-dvh w-75.5 shrink-0 flex-col gap-6 overflow-y-auto border-e px-6 py-6 lg:flex"
    >
      <div className="grid gap-6 px-2 pt-8">
        <DashboardLogo className="mx-auto w-fit" />
        <Link
          href="/"
          target="_blank"
          rel="noopener"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-bg-maroon-secondary hover:bg-bg-maroon dark:hover:bg-bg-primary",
          )}
        >
          <Flower aria-hidden="true" className="size-6" />
          {t("previewWebsite")}
        </Link>
        <DashboardNavigation />
      </div>
      <div className="border-border-muted mt-auto border-t pt-4">
        <DashboardUserMenu variant="desktop" />
      </div>
    </aside>
  );
}
