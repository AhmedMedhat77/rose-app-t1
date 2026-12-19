"use client";

import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";

export function DashboardBreadcrumb() {
  // Translation
  const t = useTranslations("Dashboard");

  // Navigation
  const pathname = usePathname();

  // Variables
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label={t("breadcrumb")} className="min-w-0">
      <ol className="text-text-default flex flex-wrap items-center gap-x-1 gap-y-0.5 text-xs lg:gap-x-2 lg:text-sm">
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const routeKey = segments.slice(1, index + 1).join("/");
          const label = t.has(routeKey)
            ? t(routeKey)
            : t.has(segment)
              ? t(segment)
              : segment.replaceAll("-", " ");
          const isCurrent = index === segments.length - 1;

          return (
            <li key={href} className="flex min-w-0 items-center gap-1 lg:gap-2">
              {index > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="size-3 shrink-0 lg:size-4 rtl:rotate-180"
                />
              )}
              {isCurrent ? (
                <span
                  aria-current="page"
                  className="text-text-maroon truncate font-medium"
                >
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="truncate rounded-sm hover:underline"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
