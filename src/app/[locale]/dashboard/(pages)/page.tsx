import { redirect } from "@/i18n/navigation";

export default async function DashboardHomePage({
  params,
}: PageProps<"/[locale]/dashboard">) {
  const { locale } = await params;
  redirect({ href: "/dashboard/overview", locale });
}
