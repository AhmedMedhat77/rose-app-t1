import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EditOccasionForm } from "@/features/dashboard/occasions/components/edit-occasion-form";
import { getOccasion } from "@/shared/lib/apis/occasions.api";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/dashboard/occasions/update/[id]">): Promise<Metadata> {
  const { id } = await params;
  return pageMetadata(
    "dashboardOccasionEdit",
    `/dashboard/occasions/update/${encodeURIComponent(id)}`,
    { index: false, follow: false },
  )({ params });
}

export default async function UpdateOccasionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSessionToken();
  const occasion = session?.accessToken
    ? await getOccasion(id, session.accessToken)
    : null;

  if (!occasion) notFound();

  return <EditOccasionForm occasion={occasion} />;
}
