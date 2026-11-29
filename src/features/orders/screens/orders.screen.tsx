import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { OrdersList } from "../components/orders-list";
import { getOrdersPagination } from "../lib/utils/order.util";
import { OrdersListSkeleton } from "../skeletons/orders-list.skeleton";

interface OrdersScreenProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function OrdersContent({ params, searchParams }: OrdersScreenProps) {
  const { locale } = await params;
  const { page, limit } = getOrdersPagination(await searchParams);

  // A new key per page remounts the boundary, so the skeleton shows on every page change.
  return (
    <Suspense key={`${page}-${limit}`} fallback={<OrdersListSkeleton />}>
      <OrdersList locale={locale} page={page} limit={limit} />
    </Suspense>
  );
}

export default async function OrdersScreen({
  params,
  searchParams,
}: OrdersScreenProps) {
  const t = await getTranslations("Orders");

  return (
    <section className="container flex flex-col gap-6 py-15.5">
      <h1 className="text-text-plain text-4xl font-bold">{t("title")}</h1>

      <Suspense fallback={<OrdersListSkeleton />}>
        <OrdersContent params={params} searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
