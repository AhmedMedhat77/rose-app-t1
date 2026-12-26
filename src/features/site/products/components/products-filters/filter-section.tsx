"use client";

import type { ReactNode } from "react";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";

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
      <div className="mb-2.5 flex min-h-6 items-center justify-between gap-2">
        <h3 className="text-text-plain text-lg leading-none font-semibold">
          {title}
        </h3>
        {isActive && (
          <Button
            type="button"
            onClick={onReset}
            className="text-text-danger flex min-h-6 items-center bg-transparent px-0 text-sm hover:bg-transparent"
          >
            <X className="size-3.75" aria-hidden />
            {t("filtersReset")}
          </Button>
        )}
      </div>

      {children}
    </section>
  );
}
