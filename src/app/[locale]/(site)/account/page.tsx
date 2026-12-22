import type { Metadata } from "next";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";

import { authOptions } from "@/auth";
import { ChangePasswordForm } from "@/features/site/account-settings/components/change-password-form";
import { ProfileForm } from "@/features/site/account-settings/components/profile-form";
import { ProfileLoadError } from "@/features/site/account-settings/components/profile-load-error";
import { AccountSettingsNavigation } from "@/features/site/account-settings/layout/account-settings-navigation";
import { getProfile } from "@/features/site/account-settings/lib/apis/profile.api";
import { ProfileFormSkeleton } from "@/features/site/account-settings/skeletons/profile-form-skeleton";
import { ChangePasswordSkeleton } from "@/features/site/account-settings/skeletons/change-password-skeleton";
import { redirect } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

interface AccountSettingsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab?: string }>;
}

export async function generateMetadata({
  params,
}: Pick<AccountSettingsPageProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "account",
    path: "/account",
    noIndex: true,
  });
}

export default async function AccountSettingsPage({
  params,
  searchParams,
}: AccountSettingsPageProps) {
  const t = await getTranslations("accountSettings");

  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-0 lg:py-15.5">
      <div className="mb-8">
        <h1 className="text-text-plain text-2xl font-bold tracking-tight sm:text-3xl">
          {t("title")}
        </h1>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="hidden lg:block">
          <AccountSettingsNavigation variant="sidebar" />
        </div>
        <div className="lg:hidden">
          <AccountSettingsNavigation variant="tabs" />
        </div>

        <section className="grow p-0 sm:p-4 lg:p-6">
          <Suspense fallback={<ProfileFormSkeleton />}>
            <AccountSettingsContent
              params={params}
              searchParams={searchParams}
            />
          </Suspense>
        </section>
      </div>
    </div>
  );
}

async function AccountSettingsContent({
  params,
  searchParams,
}: AccountSettingsPageProps) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const isPasswordTab = tab === "change-password";
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    redirect({ href: "/login", locale });
    return null;
  }

  if (isPasswordTab) {
    return (
      <Suspense fallback={<ChangePasswordSkeleton />}>
        <ChangePasswordForm />
      </Suspense>
    );
  }

  const profile = await getProfile(userId).catch(() => null);
  if (!profile) return <ProfileLoadError />;

  return (
    <Suspense fallback={<ProfileFormSkeleton />}>
      <ProfileForm profile={profile} />
    </Suspense>
  );
}
