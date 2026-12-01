"use client";

import { useSearchParams } from "next/navigation";

import { cn } from "cn";
import { Lock, LogOut, UserRoundPen } from "lucide-react";
import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";

import { Link, useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { Button } from "@/shared/ui/button";
import { addToast } from "@/shared/ui/toast";

function SidebarContent() {
  // Translation
  const t = useTranslations("accountSettings");

  // Navigation
  const router = useRouter();

  // Hooks
  const searchParams = useSearchParams();

  // Variables
  const currentTab = searchParams.get("tab") || "profile";
  const navItems = [
    {
      id: "profile",
      label: t("sidebar.profile"),
      icon: UserRoundPen,
      href: { pathname: "/account", query: { tab: "profile" } },
    },
    {
      id: "change-password",
      label: t("sidebar.changePassword"),
      icon: Lock,
      href: {
        pathname: "/account",
        query: { tab: "change-password" },
      },
    },
  ];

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

  return (
    <>
      <div className="bg-bg-subtle border-border-muted flex w-full justify-center py-1">
        {/* Top Navigation Items */}
        <nav className="flex w-full gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "flex flex-1 items-center justify-center gap-3 px-4 py-3 text-sm font-medium transition-colors first:rounded-s-lg last:rounded-e-lg",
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

        {/* Bottom Logout Action */}
        {/* <div className="mt-auto">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="bg-bg-muted h-11 w-full justify-start gap-2.5 rounded-sm px-4 py-3 text-red-600 dark:text-red-400"
        >
          <LogOut className="h-5 w-5 shrink-0 text-red-600 ltr:rotate-180 dark:text-red-400" />
          <span className="font-medium">{t("sidebar.logout")}</span>
        </Button>
      </div> */}
      </div>
      <div className="mt-auto">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="bg-bg-muted order-last h-11 w-full justify-center gap-2.5 rounded-sm px-4 py-3 text-red-600 dark:text-red-400"
        >
          <LogOut className="h-5 w-5 shrink-0 text-red-600 ltr:rotate-180 dark:text-red-400" />
          <span className="font-medium">{t("sidebar.logout")}</span>
        </Button>
      </div>
    </>
  );
}

export function AccountSettingsTabs() {
  return <SidebarContent />;
}
