"use client";

import { useEffect } from "react";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

interface StorefrontErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function StorefrontError({
  error,
  retry,
}: StorefrontErrorProps) {
  // Translation
  const t = useTranslations("ServerError");

  // Effects
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main>
      <section
        role="alert"
        className="flex min-h-80 flex-col items-center justify-center gap-4 p-6 text-center"
      >
        <h1 className="text-text-primary text-xl font-semibold">
          {t("errorTitle")}
        </h1>
        <p className="text-text-muted">{t("errorDescription")}</p>
        <Button onClick={retry}>{t("retry")}</Button>
      </section>
    </main>
  );
}
