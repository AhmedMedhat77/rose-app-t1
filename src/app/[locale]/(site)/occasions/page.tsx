import { OccasionsScreen } from "@/features/site/collections/screens/occasions.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("occasions", "/occasions");

export default function OccasionsPage() {
  return <OccasionsScreen />;
}
