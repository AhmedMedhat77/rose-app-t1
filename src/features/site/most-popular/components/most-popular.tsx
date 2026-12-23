import { cn } from "cn";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import SectionsTitle from "@/shared/components/sections-title";
import { buttonVariants } from "@/shared/ui/button";

import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import { getOccasions } from "@/shared/lib/apis/occasions.api";
import { MostPopularSkeleton } from "../skeletons/most-popular.skeleton";
import MostPopularProducts from "./most-popular-products";
import MostPopularTabs from "./most-popular-tabs";

type Props = {
  searchParams: Promise<{ occasionId?: string }>;
};

export default function MostPopular({ searchParams }: Props) {
  return (
    <SuspenseReveal fallback={<MostPopularSkeleton />}>
      <MostPopularContent searchParams={searchParams} />
    </SuspenseReveal>
  );
}

async function MostPopularContent({ searchParams }: Props) {
  const { occasionId } = await searchParams;
  const t = await getTranslations();

  const { payload } = await getOccasions({ page: 1, limit: 12 });
  const occasions = payload.data;

  const initialOccasionId = occasions?.[0]?.id ?? "";

  const selectedOccasionId = occasions?.some(
    (occasion) => occasion.id === occasionId,
  )
    ? occasionId!
    : initialOccasionId;

  return (
    <section className="container my-4 lg:my-20">
      <MostPopularTabs
        occasions={occasions}
        selectedOccasionId={selectedOccasionId}
        sectionTitle={<SectionsTitle mainTitle={t("mostPopular.label")} />}
      />

      <MostPopularProducts occasionId={selectedOccasionId} />

      <div className="mt-8 flex justify-end">
        <Link
          href="/products"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "text-text-maroon-700 hover:text-text-maroon-700 min-h-11 border-0 hover:bg-transparent dark:bg-transparent dark:hover:bg-transparent",
          )}
        >
          <span>{t("ViewMore.ViewMore")}</span>
          <ArrowRightIcon className="rtl:rotate-180" />
        </Link>
      </div>
    </section>
  );
}
