import { Suspense } from "react";

import { useTranslations } from "next-intl";

import { OccasionCollections } from "../components/occasion-collections";
import { CollectionHeader } from "../components/collection-header";
import { CollectionGridSkeleton } from "../skeletons/collection-grid.skeleton";

export function OccasionsScreen() {
  // Translation
  const t = useTranslations("CollectionsPage");

  return (
    <div className="container mx-auto px-4 py-10">
      <CollectionHeader
        label={t("occasionsLabel")}
        title={t("occasionsTitle")}
        intro={t("occasionsIntro")}
      />

      <section aria-label={t("occasionsTitle")} className="mt-10">
        <Suspense fallback={<CollectionGridSkeleton />}>
          <OccasionCollections />
        </Suspense>
      </section>
    </div>
  );
}
