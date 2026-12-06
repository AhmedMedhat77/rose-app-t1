import { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { AccountSettingsSidebar } from "@/features/account-settings/layout/account-settings-sidebar";
import { AccountSettingsTabs } from "@/features/account-settings/layout/account-settings-tabs";

interface AccountSettingsLayoutProps {
  children: ReactNode;
}

export default async function AccountSettingsLayout({
  children,
}: AccountSettingsLayoutProps) {
  const t = await getTranslations("accountSettings");

  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-0 lg:py-15.5">
      <div className="mb-8">
        <h1 className="text-text-plain text-2xl font-bold tracking-tight sm:text-3xl">
          {t("title")}
        </h1>
      </div>

      <div className="hidden flex-row gap-6 lg:flex">
        <AccountSettingsSidebar />

        <section className="grow p-0 sm:p-4 lg:p-6">{children}</section>
      </div>
      <div className="flex flex-col gap-6 lg:hidden">
        <AccountSettingsTabs />

        <section className="grow p-0 sm:p-4 lg:p-6">{children}</section>
      </div>
    </div>
  );
}
