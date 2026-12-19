import type { Metadata } from "next";
import { Suspense } from "react";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { ChangePasswordForm } from "@/features/account-settings/components/change-password-form";
import { ProfileForm } from "@/features/account-settings/components/profile-form";
import { ProfileLoadError } from "@/features/account-settings/components/profile-load-error";
import { getProfile } from "@/features/account-settings/lib/apis/profile.api";
import { ProfileFormSkeleton } from "@/features/account-settings/skeletons/profile-form-skeleton";
import { ChangePasswordSkeleton } from "@/features/account-settings/skeletons/change-password-skeleton";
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

export default function AccountSettingsPage({
  params,
  searchParams,
}: AccountSettingsPageProps) {
  return (
    <section>
      <Suspense fallback={<ProfileFormSkeleton />}>
        <AccountSettingsContent params={params} searchParams={searchParams} />
      </Suspense>
    </section>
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

  const profile = await getProfile(userId).catch(() => null);
  if (!profile) return <ProfileLoadError />;

  return (
    <Suspense
      fallback={
        isPasswordTab ? <ChangePasswordSkeleton /> : <ProfileFormSkeleton />
      }
    >
      {isPasswordTab ? (
        <ChangePasswordForm />
      ) : (
        <ProfileForm profile={profile} />
      )}
    </Suspense>
  );
}
