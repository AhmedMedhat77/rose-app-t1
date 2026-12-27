import { AddOccasionForm } from "@/features/dashboard/occasions/components/add-occasion-form";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardOccasionAdd",
  "/dashboard/occasions/add",
  { index: false, follow: false },
);

export default function AddOccasionPage() {
  return <AddOccasionForm />;
}
