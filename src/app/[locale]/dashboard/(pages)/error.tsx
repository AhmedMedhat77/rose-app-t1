"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import serverDown from "@/assets/server-down.png";
import { Link } from "@/i18n/navigation";

interface DashboardErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({ reset }: DashboardErrorProps) {
  const t = useTranslations("DashboardSystem");

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-10">
      <section className="flex w-full max-w-3xl flex-col items-center text-center">
        <Image
          src={serverDown}
          alt=""
          loading="eager"
          sizes="(min-width: 40rem) 160px, 128px"
          className="mb-8 h-auto w-32 object-contain sm:w-40"
        />

        <h1 className="text-text-primary text-xl font-bold sm:text-2xl">
          {t("title")}
        </h1>

        <p className="text-text-secondary mt-2 text-sm sm:text-base">
          {t("description")}
        </p>

        <div className="bg-border-primary mt-5 h-px w-full max-w-md" />

        <button
          onClick={reset}
          className="border-border-primary text-text-primary hover:bg-bg-secondary mt-6 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors"
        >
          {t("retry")}
        </button>

        <Link
          href="/"
          className="text-text-primary mt-3 text-sm font-medium underline"
        >
          {t("home")}
        </Link>
      </section>
    </div>
  );
}
