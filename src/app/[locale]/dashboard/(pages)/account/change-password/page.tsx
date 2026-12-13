import { getTranslations } from "next-intl/server";

import { ChangePasswordForm } from "@/features/site/account-settings/components/change-password-form";

export default async function AdminChangePasswordPage() {
  const t = await getTranslations("accountSettings.sidebar");

  return (
    <div>
      <h1 className="text-text-plain text-2xl font-bold">
        {t("changePassword")}
      </h1>
      <section className="mt-6 rounded-2xl bg-white p-6">
        <ChangePasswordForm />
      </section>
    </div>
  );
}
