import { Suspense } from "react";

import { DashboardBreadcrumb } from "./dashboard-breadcrumb";
import { DashboardLogo } from "./dashboard-logo";
import { DashboardUserMenu } from "./dashboard-user-menu";

export function DashboardNavbar() {
  return (
    <header className="border-border-subtle bg-bg-plain sticky top-0 z-20 flex min-h-17 items-center gap-2 border-b px-4 py-2 lg:gap-3">
      <DashboardLogo className="shrink-0 lg:hidden" />
      <Suspense>
        <DashboardBreadcrumb />
      </Suspense>
      <div className="ms-auto shrink-0 lg:hidden">
        <DashboardUserMenu variant="mobile" />
      </div>
    </header>
  );
}
