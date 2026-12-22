"use client";

import type { ReactNode } from "react";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";

interface FilterSectionProps {
  title: string;
  isActive: boolean;
  onReset: () => void;
  children: ReactNode;
}

export default function FilterSection({
  title,
  isActive,
  onReset,
  children,
}: FilterSectionProps) {
  // Translation
  const t = useTranslations("productFilter");

  return (
    <section className="border-border-subtle dark:border-border-soft border-b py-5 first:pt-0">
      <div className="mb-3 flex min-h-6 items-center justify-between gap-2">
        <h3 className="text-text-plain text-lg leading-none font-semibold">
          {title}
        </h3>
        {isActive && (
          <button
            type="button"
            onClick={onReset}
            className="text-text-danger flex min-h-6 items-center gap-1 text-sm"
          >
            <X className="size-3.75" aria-hidden />
            {t("filtersReset")}
          </button>
        )}
      </div>

      {children}
    </section>
  );
}
