import { Suspense } from "react";

import { FeaturesStrip } from "@/features/home/components/hero-section/features-strip";
import MostPopular from "@/features/mostPopular/components/most-popular";
import AboutSection from "@/features/home/components/about-section/about-section";
import Gallery from "@/features/gallery/components/Gallery";
import Testimonials from "@/features/testimonials/components/Testimonials";
import { TestimonialsSkeleton } from "@/features/testimonials/skeletons/testimonials.skeleton";
import Companies from "@/features/companies/Companies";
import { Hero } from "@/features/home/components/hero-section/hero";
import BestSelling from "@/features/bestSelling/components/best-selling";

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

      <Suspense fallback={<TestimonialsSkeleton />}>
        <Testimonials />
      </Suspense>

      <div className="mx-auto w-full max-w-[80rem]">
        <Companies />
      </div>
    </div>
  );
}
