import { redirect } from "@/i18n/navigation";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "dashboardOverview",
  "/dashboard/overview",
  { index: false, follow: false },
);

export default async function DashboardHomePage({
  params,
}: PageProps<"/[locale]/dashboard">) {
  const { locale } = await params;
  redirect({ href: "/dashboard/overview", locale });
}
