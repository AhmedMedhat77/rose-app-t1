import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";

import { authOptions } from "@/auth";
import { ProfileForm } from "@/features/site/account-settings/components/profile-form";
import { ProfileLoadError } from "@/features/site/account-settings/components/profile-load-error";
import { ProfileFormSkeleton } from "@/features/site/account-settings/skeletons/profile-form-skeleton";
import { Link, redirect } from "@/i18n/navigation";
import { getProfile } from "@/shared/lib/apis/profile.api";
import { DASHBOARD_CHANGE_PASSWORD_PATH } from "@/features/dashboard/lib/constants/dashboard-navigation.constant";

export default async function AdminAccountSettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = await getTranslations("accountSettings");

  return (
    <div>
      <h1 className="text-text-plain text-2xl font-bold">{t("title")}</h1>
      <section className="mt-6 rounded-2xl bg-white p-6">
        <Suspense fallback={<ProfileFormSkeleton />}>
          <AdminProfileContent params={params} />
        </Suspense>
      </section>
    </div>
  );
}

async function AdminProfileContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("accountSettings.sidebar");
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    redirect({ href: "/login", locale });
    return null;
  }

  const profile = await getProfile(userId).catch(() => null);
  if (!profile) return <ProfileLoadError />;

  return (
    <ProfileForm
      profile={profile}
      fullWidthFields
      extraActions={
        <Link
          href={DASHBOARD_CHANGE_PASSWORD_PATH}
          className="text-text-plain ms-4 text-sm font-medium"
        >
          {t("changePassword")}
        </Link>
      }
    />
  );
}
