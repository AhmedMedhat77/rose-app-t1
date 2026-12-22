import { notFound } from "next/navigation";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("notFound", "/dashboard", {
  index: false,
  follow: false,
});

export default function DashboardCatchAllPage() {
  notFound();
}
