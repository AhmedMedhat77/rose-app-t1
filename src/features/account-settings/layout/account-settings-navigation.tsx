"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { signOut } from "next-auth/react";
import { Lock, LogOut, UserRoundPen } from "lucide-react";
import { cn } from "cn";

import { Link, useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";
import { Button } from "@/shared/ui/button";

interface AccountSettingsNavigationProps {
  variant: "sidebar" | "tabs";
}

export function AccountSettingsNavigation({
  variant,
}: AccountSettingsNavigationProps) {
  // Translation
  const t = useTranslations("accountSettings");

  // Navigation
  const router = useRouter();

  // Hooks
  const searchParams = useSearchParams();

  // Variables
  const isSidebar = variant === "sidebar";
  const currentTab = searchParams.get("tab") || "profile";
  const passwordLabel = t(
    isSidebar ? "sidebar.changePassword" : "sidebar.password",
  );
  const navItems = [
    {
      id: "profile",
      label: t("sidebar.profile"),
      icon: UserRoundPen,
      href: { pathname: "/account", query: { tab: "profile" } },
    },
    {
      id: "change-password",
      label: passwordLabel,
      icon: Lock,
      href: { pathname: "/account", query: { tab: "change-password" } },
    },
  ];
  const navigation = (
    <nav
      className={cn("flex", isSidebar ? "flex-col gap-2.5" : "w-full gap-1")}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;

        return (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "flex items-center gap-3 text-sm font-medium transition-colors",
              isSidebar
                ? "rounded-lg px-4 py-3"
                : "flex-1 justify-center gap-2 rounded-xl px-2 py-3 whitespace-nowrap",
              isActive
                ? "bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900"
                : "hover:bg-muted text-zinc-800 dark:text-zinc-200",
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
  const logoutButton = (
    <Button
      variant="ghost"
      onClick={handleLogout}
      className={cn(
        "bg-bg-muted h-11 w-full gap-2.5 rounded-sm px-4 py-3 text-red-600 dark:text-red-400",
        isSidebar ? "justify-start" : "order-last justify-center",
      )}
    >
      <LogOut className="h-5 w-5 shrink-0 text-red-600 ltr:rotate-180 dark:text-red-400" />
      <span className="font-medium">{t("sidebar.logout")}</span>
    </Button>
  );

  // Functions
  async function handleLogout() {
    try {
      await signOut({ redirect: false });
      addToast(TOAST_STATE.Successful, t("toasts.logoutSuccess"));
      router.replace("/");
    } catch {
      addToast(TOAST_STATE.Unsuccessful, t("toasts.logoutError"));
    }
  }

  if (isSidebar) {
    return (
      <aside className="bg-bg-subtle border-border-muted flex h-full min-h-180 w-75 flex-col justify-between rounded-lg border p-4">
        {navigation}
        <div className="mt-auto">{logoutButton}</div>
      </aside>
    );
  }

  return (
    <>
      <div className="bg-bg-subtle rounded-2xl p-1">{navigation}</div>
      <hr className="border-border-muted my-4 w-full border-t" />
      <div className="mt-auto">{logoutButton}</div>
    </>
  );
}
