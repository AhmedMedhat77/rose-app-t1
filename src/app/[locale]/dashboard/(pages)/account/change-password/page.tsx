import { getTranslations } from "next-intl/server";

import { ChangePasswordForm } from "@/features/site/account-settings/components/change-password-form";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardChangePassword",
  "/dashboard/account/change-password",
  { index: false, follow: false },
);

export default async function AdminChangePasswordPage() {
  const t = await getTranslations("accountSettings.sidebar");

  return (
    <div>
      <h1 className="text-text-plain text-2xl font-bold">
        {t("changePassword")}
      </h1>
      <section className="bg-bg-plain mt-6 rounded-2xl p-6">
        <ChangePasswordForm />
      </section>
    </div>
  );
}
