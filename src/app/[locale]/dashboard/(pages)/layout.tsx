import { DashboardNavbar } from "@/features/dashboard/layout/dashboard-navbar";
import { DashboardMobileNav } from "@/features/dashboard/layout/dashboard-navigation";
import { DashboardSidebar } from "@/features/dashboard/layout/dashboard-sidebar";

export default function DashboardLayout({
  children,
}: LayoutProps<"/[locale]/dashboard">) {
  return (
    <div className="bg-bg-subtle text-text-plain flex min-h-dvh">
      <DashboardSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar />
        <div className="flex-1 px-4 pt-4 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:p-6">
          {children}
        </div>
        <DashboardMobileNav />
      </div>
    </div>
  );
}
