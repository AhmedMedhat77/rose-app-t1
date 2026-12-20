import { TriangleAlert } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { cn } from "@/shared/lib/utils/cn.util";

// TODO: delete this component (and the "DummyNotice" messages) once real content is in place.
export async function DummyNotice({ className }: { className?: string }) {
  const t = await getTranslations("DummyNotice");

  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-2 rounded-md border border-dashed border-amber-500/60 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/30 dark:text-amber-200",
        className,
      )}
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>{t("text")}</p>
    </div>
  );
}
