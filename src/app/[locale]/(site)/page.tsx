import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { FeaturesStrip } from "@/features/site/home/components/hero-section/features-strip";
import MostPopular from "@/features/site/mostPopular/components/most-popular";
import AboutSection from "@/features/site/home/components/about-section/about-section";
import Gallery from "@/features/site/gallery/components/Gallery";
import Testimonials from "@/features/site/testimonials/components/Testimonials";
import { TestimonialsSkeleton } from "@/features/testimonials/skeletons/testimonials.skeleton";
import Companies from "@/features/site/companies/Companies";
import { Hero } from "@/features/site/home/components/hero-section/hero";
import BestSelling from "@/features/site/bestSelling/components/best-selling";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    occasionId?: string;
  }>;
};

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "home",
    path: "/",
  });
}

export default async function HomePage({ searchParams }: Props) {
  const t = await getTranslations("Metadata");

  return (
    <div>
      <h1 className="sr-only">{t("homeTitle")}</h1>

      <Hero />

      <FeaturesStrip />

      <div className="w-full">
        <BestSelling />

        <MostPopular searchParams={searchParams} />
        <MostPopular searchParams={searchParams} />

        <AboutSection />

        <Gallery />
      </div>

      <Suspense fallback={<TestimonialsSkeleton />}>
        <Testimonials />
      </Suspense>

      <div className="w-full">
        <Companies />
      </div>
    </div>
  );
}
