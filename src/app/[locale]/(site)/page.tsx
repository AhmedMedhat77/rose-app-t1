import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { FeaturesStrip } from "@/features/home/components/hero-section/features-strip";
import MostPopular from "@/features/mostPopular/components/most-popular";
import AboutSection from "@/features/home/components/about-section/about-section";
import Gallery from "@/features/gallery/components/Gallery";
import Testimonials from "@/features/testimonials/components/Testimonials";
import { TestimonialsSkeleton } from "@/features/testimonials/skeletons/testimonials.skeleton";
import Companies from "@/features/companies/Companies";
import { Hero } from "@/features/home/components/hero-section/hero";
import BestSelling from "@/features/bestSelling/components/best-selling";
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

      <div className="mx-auto w-full">
        <BestSelling />

        <MostPopular searchParams={searchParams} />
        <MostPopular searchParams={searchParams} />

        <AboutSection />

        <Gallery />
      </div>

      <Suspense fallback={<TestimonialsSkeleton />}>
        <Testimonials />
      </Suspense>

      <div className="mx-auto w-full">
        <Companies />
      </div>
    </div>
  );
}
