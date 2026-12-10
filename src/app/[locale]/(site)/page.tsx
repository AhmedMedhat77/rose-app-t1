import { FeaturesStrip } from "@/features/site/home/components/hero-section/features-strip";
import MostPopular from "@/features/site/mostPopular/components/most-popular";
import AboutSection from "@/features/site/home/components/about-section/about-section";
import Gallery from "@/features/site/gallery/components/Gallery";
import Testimonials from "@/features/site/testimonials/components/Testimonials";
import Companies from "@/features/site/companies/Companies";
import { Hero } from "@/features/site/home/components/hero-section/hero";
import BestSelling from "@/features/site/bestSelling/components/best-selling";

type Props = {
  searchParams: Promise<{
    occasionId?: string;
  }>;
};

export default function HomePage({ searchParams }: Props) {
  return (
    <div>
      <Hero />

      <FeaturesStrip />

      <div className="mx-auto w-full max-w-[80rem]">
        <BestSelling />

        <MostPopular searchParams={searchParams} />

        <AboutSection />

        <Gallery />
      </div>

      <Testimonials />

      <div className="mx-auto w-full max-w-[80rem]">
        <Companies />
      </div>
    </div>
  );
}
