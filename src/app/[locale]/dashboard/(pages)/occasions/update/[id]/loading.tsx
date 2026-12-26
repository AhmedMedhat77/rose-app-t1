import { useTranslations } from "next-intl";

import { Skeleton } from "@/shared/ui/skeleton";

export default function UpdateOccasionLoading() {
  const t = useTranslations("Dashboard");

  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">{t("loading")}</span>
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-95.5 w-full rounded-2xl" />
    </div>
  );
}
