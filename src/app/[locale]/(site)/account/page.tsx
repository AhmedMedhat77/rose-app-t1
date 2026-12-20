import { getServerSession } from "next-auth";
import { Suspense } from "react";

import { authOptions } from "@/auth";
import { ChangePasswordForm } from "@/features/site/account-settings/components/change-password-form";
import { ProfileForm } from "@/features/site/account-settings/components/profile-form";
import { ProfileLoadError } from "@/features/site/account-settings/components/profile-load-error";
import { ChangePasswordSkeleton } from "@/features/site/account-settings/skeletons/change-password.skeleton";
import { ProfileFormSkeleton } from "@/features/site/account-settings/skeletons/profile-form.skeleton";
import { redirect } from "@/i18n/navigation";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import { getProfile } from "@/shared/lib/apis/profile.api";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("account", "/account", {
  index: false,
});

interface AccountSettingsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab?: string }>;
}

export default async function AccountSettingsPage({
  params,
  searchParams,
}: AccountSettingsPageProps) {
  return (
    <section>
      <SuspenseReveal fallback={<ProfileFormSkeleton />}>
        <AccountSettingsContent params={params} searchParams={searchParams} />
      </SuspenseReveal>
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
    <SuspenseReveal
      fallback={
        isPasswordTab ? <ChangePasswordSkeleton /> : <ProfileFormSkeleton />
      }
    >
      {isPasswordTab ? (
        <ChangePasswordForm />
      ) : (
        <ProfileForm profile={profile} />
      )}
    </SuspenseReveal>
  );
}
