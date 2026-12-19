import Image from "next/image";

import { useTranslations } from "next-intl";
import { ArrowRight, Gift } from "lucide-react";

import { Link } from "@/i18n/navigation";

import type { CollectionItem } from "../lib/types/collection.types";

interface CollectionCardProps {
  item: CollectionItem;
  isEager?: boolean;
  isLcp?: boolean;
}

export function CollectionCard({
  item,
  isEager = false,
  isLcp = false,
}: CollectionCardProps) {
  // Translation
  const t = useTranslations("CollectionsPage");

  // Variables
  const href = { pathname: "/products", query: { [item.filterKey]: item.id } };
  const hasCount = item.productCount !== undefined;

  return (
    <Link
      href={href}
      className="group border-border-muted bg-bg-plain dark:bg-bg-subtle shadow-subtle-sm focus-visible:ring-ring flex h-full flex-col overflow-hidden rounded-xl border transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
    >
      <div className="bg-bg-primary-fade dark:bg-bg-plain relative aspect-square overflow-hidden">
        {item.image ? (
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            loading={isEager ? "eager" : undefined}
            fetchPriority={isLcp ? "high" : undefined}
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <Gift
            aria-hidden
            className="text-text-maroon absolute inset-0 m-auto size-16"
          />
        )}
      </div>

      <div className="flex flex-1 items-center justify-between gap-3 p-3 sm:p-4">
        <div className="min-w-0">
          <h2 className="text-text-plain line-clamp-2 text-base font-semibold sm:text-lg">
            {item.title}
          </h2>
          {hasCount && (
            <p className="text-text-soft mt-1 text-sm">
              {t("productCount", { count: item.productCount ?? 0 })}
            </p>
          )}
        </div>
        <span
          aria-hidden
          className="bg-maroon-600 text-text-inverse dark:bg-bg-primary-saturated dark:text-bg-plain hidden size-9 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 sm:flex rtl:group-hover:-translate-x-1"
        >
          <ArrowRight className="size-4 rtl:rotate-180" />
        </span>
      </div>
    </Link>
  );
}
