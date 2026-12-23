import { useTranslations } from "next-intl";

import FetchFeedback from "@/shared/components/fetch-feedback";
import { RetryButton } from "@/shared/components/retry-button";

import { EAGER_CARD_COUNT } from "../lib/constants/collections.constant";
import type { CollectionItem } from "../lib/types/collection.types";
import { CollectionCard } from "./collection-card";

interface CollectionGridProps {
  /** `undefined` means the request failed. */
  items: CollectionItem[] | undefined;
}

export function CollectionGrid({ items }: CollectionGridProps) {
  // Translation
  const t = useTranslations("CollectionsPage");

  if (!items) {
    return (
      <div className="flex flex-col items-center gap-3 py-16">
        <FetchFeedback>{t("loadError")}</FetchFeedback>
        <RetryButton label={t("retry")} />
      </div>
    );
  }

  if (!items.length) {
    return (
      <p className="text-text-soft py-16 text-center text-base">{t("empty")}</p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
      {items.map((item, index) => (
        <li key={item.id}>
          <CollectionCard
            item={item}
            isEager={index < EAGER_CARD_COUNT}
            isLcp={index === 0}
          />
        </li>
      ))}
    </ul>
  );
}
