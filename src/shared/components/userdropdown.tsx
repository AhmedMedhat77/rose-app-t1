"use client";

import dynamic from "next/dynamic";

import {
  ChevronDown,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  MapPin,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import FormDivider from "@/features/site/auth/components/shared/form-divider";
import { useRole } from "@/features/site/auth/hooks/use-role";
import { ADMIN_ROLES } from "@/shared/lib/constants/role.constant";

const AddressesDialog = dynamic(
  () => import("@/features/site/addresses/components/addresses-dialog"),
  { ssr: false },
);

export default function UserDropdown() {
  const t = useTranslations("UserDropdown");
  const { data: session } = useSession();
  const [addressesOpen, setAddressesOpen] = useState(false);
  // Mount the dialog on first open, then keep it so the close animation plays.
  const [addressesMounted, setAddressesMounted] = useState(false);
  const firstName = session?.user?.firstName ?? t("myAccount");
  const fullName =
    `${firstName ?? ""} ${session?.user?.lastName ?? ""}`.trim() ||
    t("myAccount");
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };
  const { can } = useRole();
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              type="button"
              aria-label={fullName}
              className="gap-0 px-0 hover:bg-transparent dark:bg-transparent"
            />
          }
        >
          <UserRound aria-hidden="true" className="size-6 shrink-0" />
          <span className="hidden flex-col items-start lg:flex">
            <span className="text-text-soft text-xs font-normal">
              {t("hello")}
            </span>
            <span className="text-text-maroon-700 max-w-40 truncate text-base font-medium">
              {firstName}
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className="text-text-soft hidden size-4.5 shrink-0 sm:block"
          />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          side="bottom"
          sideOffset={8}
          className="border-border-subtle w-60 min-w-60 rounded-[12px] border p-0"
        >
          <DropdownMenuGroup className="p-1.25">
            <DropdownMenuLabel className="text-text-primary px-2 py-1.5 text-sm font-semibold">
              {fullName}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <FormDivider />

          <DropdownMenuGroup className="p-1.25">
            <DropdownMenuItem
              render={<Link href="/account" />}
              className="text-text-plain gap-2 px-2 py-1.5 text-sm font-medium"
            >
              <UserRound aria-hidden="true" className="size-4" />
              <span>{t("account")}</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => {
                setAddressesMounted(true);
                setAddressesOpen(true);
              }}
              className="text-text-plain gap-2 px-2 py-1.5 text-sm font-medium"
            >
              <MapPin aria-hidden="true" className="size-4" />
              <span>{t("addresses")}</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              render={<Link href="/orders" />}
              className="text-text-plain gap-2 px-2 py-1.5 text-sm font-medium"
            >
              <ClipboardList aria-hidden="true" className="size-4" />
              <span>{t("orders")}</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          {can(ADMIN_ROLES) && (
            <>
              <FormDivider />
              <DropdownMenuGroup className="p-1.25">
                <DropdownMenuItem
                  render={<Link href="/dashboard" />}
                  className="text-text-plain gap-2 px-2 py-1.5 text-sm font-medium"
                >
                  <LayoutDashboard aria-hidden="true" className="size-4" />
                  <span>{t("dashboard")}</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )}

          <FormDivider />
          <DropdownMenuGroup className="p-1.25">
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-text-plain gap-2 px-2 py-1.5 text-sm font-medium"
            >
              <LogOut aria-hidden="true" className="size-4 rtl:rotate-180" />
              <span>{t("logout")}</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {addressesMounted && (
        <AddressesDialog open={addressesOpen} onOpenChange={setAddressesOpen} />
      )}
    </>
  );
}
