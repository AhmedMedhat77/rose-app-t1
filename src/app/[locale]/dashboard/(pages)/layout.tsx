import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { DashboardNavbar } from "@/features/dashboard/layout/dashboard-navbar";
import { DashboardMobileNav } from "@/features/dashboard/layout/dashboard-navigation";
import { DashboardSidebar } from "@/features/dashboard/layout/dashboard-sidebar";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]/dashboard">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: {
      template: `%s | ${t("dashboardTitle")}`,
      default: t("dashboardTitle"),
    },
    description: t("dashboardDescription"),
    robots: { index: false, follow: false },
  };
}

export default async function DashboardLayout({
  children,
}: LayoutProps<"/[locale]/dashboard">) {
  const t = await getTranslations("Dashboard");

  return (
    <div className="bg-bg-subtle text-text-plain flex min-h-dvh">
      <a
        href="#dashboard-content"
        className="bg-bg-plain focus-visible:ring-ring sr-only z-50 rounded-lg px-4 py-2 font-medium focus-visible:not-sr-only focus-visible:absolute focus-visible:start-4 focus-visible:top-4 focus-visible:ring-2"
      >
        {t("skipToContent")}
      </a>
      <DashboardSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar />
        <main
          id="dashboard-content"
          tabIndex={-1}
          className="flex-1 px-4 pt-4 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:p-6"
        >
          {children}
        </main>
        <DashboardMobileNav />
      </div>
    </div>
  );
}
