import { Suspense } from "react";

import { useTranslations } from "next-intl";

import { CategoryCollections } from "../components/category-collections";
import { CollectionHeader } from "../components/collection-header";
import { CollectionGridSkeleton } from "../skeletons/collection-grid.skeleton";

export function CategoriesScreen() {
  // Translation
  const t = useTranslations("CollectionsPage");

  return (
    <div className="container mx-auto px-4 py-10">
      <CollectionHeader
        label={t("categoriesLabel")}
        title={t("categoriesTitle")}
        intro={t("categoriesIntro")}
      />

      <section aria-label={t("categoriesTitle")} className="mt-10">
        <Suspense fallback={<CollectionGridSkeleton />}>
          <CategoryCollections />
        </Suspense>
      </section>
    </div>
  );
}
