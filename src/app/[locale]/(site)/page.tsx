import { FeaturesStrip } from "@/features/site/home/components/hero-section/features-strip";
import MostPopular from "@/features/site/most-popular/components/most-popular";
import AboutSection from "@/features/site/home/components/about-section/about-section";
import Gallery from "@/features/site/gallery/components/gallery-section";
import Testimonials from "@/features/site/testimonials/components/testimonials-section";
import Companies from "@/features/site/companies/components/companies";
import { Hero } from "@/features/site/home/components/hero-section/hero";
import BestSelling from "@/features/site/best-selling/components/best-selling";
import { JsonLd } from "@/shared/components/json-ld";
import { SITE_NAME, SITE_URL } from "@/shared/lib/constants/site.constant";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("home", "/", {
  absoluteTitle: true,
});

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
  searchParams: Promise<{
    occasionId?: string;
  }>;
};

export default function HomePage({ searchParams }: Props) {
  return (
    <div>
      <JsonLd data={HOME_JSON_LD} />
      <Hero />

      <FeaturesStrip />

      <div className="container mx-auto">
        <BestSelling />

        <MostPopular searchParams={searchParams} />

        <AboutSection />

        <Gallery />
      </div>

      <Testimonials />

      <div className="container mx-auto">
        <Companies />
      </div>
    </div>
  );
}
