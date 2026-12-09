"use client";

import { Suspense } from "react";

import { Flower } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/cn.util";
import { buttonVariants } from "@/shared/ui/button";

import {
  DASHBOARD_PATH,
  DASHBOARD_SECTIONS,
} from "../lib/constants/dashboard-navigation.constant";

function DashboardNavigationLinks() {
  // Translation
  const t = useTranslations("Dashboard");

  // Navigation
  const pathname = usePathname();

  return (
    <nav aria-label={t("navigation")}>
      <ul className="grid grid-cols-4 gap-1 lg:grid-cols-1 lg:gap-4">
        {DASHBOARD_SECTIONS.map(({ slug, icon: Icon }) => {
          const href = `${DASHBOARD_PATH}/${slug}`;
          const isCurrent = pathname === href;
          const isActive = isCurrent || pathname.startsWith(`${href}/`);

          return (
            <li key={slug} className="min-w-0">
              <Link
                href={href}
                aria-current={
                  isCurrent ? "page" : isActive ? "location" : undefined
                }
                className={cn(
                  "focus-visible:ring-ring flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-center text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none lg:min-h-11 lg:flex-row lg:justify-start lg:gap-2.5 lg:px-3 lg:text-start lg:text-base",
                  isActive
                    ? "bg-bg-primary-fade text-text-maroon dark:bg-bg-danger-fade"
                    : "hover:bg-bg-muted hover:text-text-primary",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0 lg:size-6"
                />
                {t(slug)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function DashboardNavigation() {
  return (
    <Suspense>
      <DashboardNavigationLinks />
    </Suspense>
  );
}

export function DashboardMobileNav() {
  // Translation
  const t = useTranslations("Dashboard");

  return (
    <div className="border-border-subtle bg-bg-plain fixed inset-x-0 bottom-0 z-30 border-t px-3 pt-3.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
      <Link
        href="/"
        target="_blank"
        rel="noopener"
        aria-label={t("previewWebsite")}
        className={cn(
          buttonVariants({ size: "icon-lg" }),
          "bg-bg-maroon-secondary hover:bg-bg-maroon dark:hover:bg-bg-primary absolute inset-x-0 -top-6 mx-auto rounded-full",
        )}
      >
        <Flower aria-hidden="true" className="size-6" />
      </Link>
      <DashboardNavigation />
    </div>
  );
}
