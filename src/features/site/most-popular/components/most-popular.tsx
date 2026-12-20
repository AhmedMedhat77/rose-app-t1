import { getTranslations, getLocale } from "next-intl/server";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { cn } from "cn";

import SectionsTitle from "@/shared/components/sections-title";
import { buttonVariants } from "@/shared/ui/button";
import { Link } from "@/i18n/navigation";

import { getOccasions } from "@/shared/lib/apis/occasions.api";
import { SuspenseReveal } from "@/shared/components/suspense-reveal";
import { MostPopularSkeleton } from "../skeletons/most-popular.skeleton";
import MostPopularTabs from "./most-popular-tabs";
import MostPopularProducts from "./most-popular-products";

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
  const locale = await getLocale();

  const { payload } = await getOccasions({ page: 1, limit: 12 });
  const occasions = payload.data;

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
