import { AboutScreen } from "@/features/site/about/screens/about.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("about", "/about");

export default function AboutPage() {
  return <AboutScreen />;
}
