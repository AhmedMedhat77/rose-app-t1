import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "contactUs",
    path: "/contact-us",
  });
}

export default async function ContactUsPage() {
  const t = await getTranslations("ContactUs");

  return (
    <section className="flex min-h-screen w-full items-center justify-center p-6">
      <h1 className="text-3xl font-semibold text-zinc-800 dark:text-zinc-50">
        {t("title")}
      </h1>
    </section>
  );
}
