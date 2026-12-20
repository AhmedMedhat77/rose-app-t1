import { Suspense } from "react";

import BestSelling from "@/features/site/best-selling/components/best-selling";
import Companies from "@/features/site/companies/components/companies";
import Gallery from "@/features/site/gallery/components/gallery-section";
import AboutSection from "@/features/site/home/components/about-section/about-section";
import { FeaturesStrip } from "@/features/site/home/components/hero-section/features-strip";
import { Hero } from "@/features/site/home/components/hero-section/hero";
import MostPopular from "@/features/site/most-popular/components/most-popular";
import Testimonials from "@/features/site/testimonials/components/testimonials-section";
import { TestimonialsSkeleton } from "@/features/site/testimonials/skeletons/testimonials.skeleton";
import { JsonLd } from "@/shared/components/json-ld";
import { SITE_NAME, SITE_URL } from "@/shared/lib/constants/site.constant";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

const HOME_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    occasionId?: string;
  }>;
};

export const generateMetadata = pageMetadata("home", "/", {
  absoluteTitle: true,
});

export default async function HomePage({ searchParams }: Props) {
  return (
    <div>
      <JsonLd data={HOME_JSON_LD} />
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
