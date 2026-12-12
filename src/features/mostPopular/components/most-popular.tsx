import { Suspense } from "react";

import { getTranslations, getLocale } from "next-intl/server";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { cn } from "cn";

import SectionsTitle from "@/shared/components/SectionsTitle";
import { buttonVariants } from "@/shared/ui/button";
import { Link } from "@/i18n/navigation";

import getAllOccasions from "../lib/apis/occasions.api";
import { MostPopularSkeleton } from "../skeletons/most-popular.skeleton";
import MostPopularTabs from "./most-popular-tabes";
import MostPopularProducts from "./most-popular-products";

type Props = {
  searchParams: Promise<{ occasionId?: string }>;
};

export default function MostPopular({ searchParams }: Props) {
  return (
    <Suspense fallback={<MostPopularSkeleton />}>
      <MostPopularContent searchParams={searchParams} />
    </Suspense>
  );
}

async function MostPopularContent({ searchParams }: Props) {
  const { occasionId } = await searchParams;
  const t = await getTranslations();
  const locale = await getLocale();

  const query = new URLSearchParams({
    page: "1",
    limit: "12",
  }).toString();

  const occasions = await getAllOccasions(query);

  const initialOccasionId = occasions?.[0]?.id ?? "";

  const selectedOccasionId = occasions?.some(
    (occasion) => occasion.id === occasionId,
  )
    ? occasionId!
    : initialOccasionId;

  return (
    <section className="container my-20">
      <MostPopularTabs
        occasions={occasions}
        selectedOccasionId={selectedOccasionId}
        sectionTitle={<SectionsTitle mainTitle={t("mostPopular.label")} />}
      />

      <MostPopularProducts occasionId={selectedOccasionId} />

      <div className="text-text-maroon-700 mt-8 flex justify-end">
        <Link
          href="/products"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "text-text-maroon-700 hover:text-text-maroon-700 border-0 hover:bg-transparent dark:bg-transparent dark:hover:bg-transparent",
          )}
        >
          <span>{t("ViewMore.ViewMore")}</span>

          {locale === "ar" ? <ArrowLeftIcon /> : <ArrowRightIcon />}
        </Link>
      </div>
    </section>
  );
}
