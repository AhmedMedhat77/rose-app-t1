"use client";

import { useTransition } from "react";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { EllipsisVertical, LogOut, Menu, UserRound } from "lucide-react";
import { signOut } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import { getPathname, Link } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import type { UserProfile } from "@/shared/lib/types/profile.types";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { addToast } from "@/shared/ui/toast";

import { DASHBOARD_ACCOUNT_PATH } from "../lib/constants/dashboard-navigation.constant";

export type DashboardUserMenuVariant = "desktop" | "mobile";

interface DashboardUserMenuClientProps {
  variant: DashboardUserMenuVariant;
  user: Pick<UserProfile, "firstName" | "lastName" | "email" | "photo"> | null;
}

export function DashboardUserMenuClient({
  variant,
  user,
}: DashboardUserMenuClientProps) {
  // Translation
  const t = useTranslations("Dashboard");
  const locale = useLocale();

  // State
  const [isSigningOut, startSignOut] = useTransition();

  // Variables
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const initials = [user?.firstName, user?.lastName]
    .map((part) => part?.trim().at(0) ?? "")
    .join("");
  const isDesktop = variant === "desktop";
  const TriggerIcon = isDesktop ? EllipsisVertical : Menu;

  // Functions
  function handleLogout() {
    startSignOut(async () => {
      const callbackUrl = getPathname({ href: "/login", locale });

      try {
        const result = await signOut({ callbackUrl, redirect: false });
        if (
          !result?.url ||
          new URL(result.url, window.location.origin).pathname !== callbackUrl
        ) {
          throw new Error("Unexpected sign-out response");
        }

        window.location.assign(callbackUrl);
      } catch {
        addToast(TOAST_STATE.Unsuccessful, t("logoutError"));
      }
    });
  }

  return (
    <div className="flex min-w-0 items-center gap-2">
      <Avatar className={isDesktop ? "size-12" : "size-10"}>
        {user?.photo && <AvatarImage src={user.photo} alt="" />}
        <AvatarFallback className="bg-bg-primary-fade text-text-maroon dark:bg-bg-danger-fade">
          {initials || <UserRound aria-hidden="true" className="size-5" />}
        </AvatarFallback>
      </Avatar>
      {isDesktop && (
        <div className="flex min-w-0 flex-1 flex-col">
          <span
            dir="auto"
            title={name}
            className="truncate text-sm font-semibold"
          >
            {name || t("signedOut")}
          </span>
          {user?.email && (
            <span
              dir="auto"
              title={user.email}
              className="text-text-soft truncate text-xs"
            >
              {user.email}
            </span>
          )}
        </div>
      )}
      <DirectionProvider direction={locale === "ar" ? "rtl" : "ltr"}>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={name ? t("userMenuFor", { name }) : t("userMenu")}
                aria-busy={isSigningOut}
              />
            }
          >
            <TriggerIcon
              aria-hidden="true"
              className={isDesktop ? "size-4.5" : "size-5"}
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={isDesktop ? "top" : "bottom"}
            align="end"
            sideOffset={8}
            className="w-56"
          >
            <DropdownMenuGroup>
              {isDesktop && user && name && (
                <DropdownMenuLabel
                  dir="auto"
                  className="border-border-subtle text-text-primary truncate border-b px-3 py-2 text-sm"
                >
                  {name}
                </DropdownMenuLabel>
              )}
              {user ? (
                <>
                  <DropdownMenuItem
                    render={<Link href={DASHBOARD_ACCOUNT_PATH} />}
                    nativeButton={false}
                    className="px-3 py-2.5"
                  >
                    <UserRound aria-hidden="true" />
                    {t(isDesktop ? "account" : "profile")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleLogout}
                    disabled={isSigningOut}
                    variant={isDesktop ? "default" : "destructive"}
                    className="border-border-subtle border-t px-3 py-2.5"
                  >
                    <LogOut aria-hidden="true" className="rtl:-scale-x-100" />
                    {t(isDesktop ? "logOut" : "logout")}
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem
                  render={<Link href="/login" />}
                  nativeButton={false}
                  className="px-3 py-2.5"
                >
                  <UserRound aria-hidden="true" />
                  {t("signIn")}
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </DirectionProvider>
    </div>
  );
}
