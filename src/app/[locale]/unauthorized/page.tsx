import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import shieldLock from "@/assets/shieldLock.png";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("unauthorized", "/unauthorized", {
  index: false,
  follow: false,
});

export default function UnauthorizedPage() {
  const t = useTranslations("Unauthorized");

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <section className="flex w-full max-w-3xl flex-col items-center text-center">
        <Image
          src={shieldLock}
          alt=""
          preload
          className="mb-8 h-auto w-32 object-contain sm:w-40"
        />

        <h1 className="text-text-primary text-xl font-bold sm:text-2xl">
          {t("title")}
        </h1>

        <p className="text-text-secondary mt-2 text-sm sm:text-base">
          {t("description")}
        </p>

        <div className="bg-border-primary mt-5 h-px w-full max-w-md" />

        <Link
          href="/"
          className="border-border-primary text-text-primary hover:bg-bg-secondary focus-visible:ring-text-primary mt-6 inline-flex min-w-28 items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          {t("home")}
        </Link>
      </section>
    </main>
  );
}
