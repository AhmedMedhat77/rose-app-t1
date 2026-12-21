"use client";

import { useTranslations } from "next-intl";

import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";

import { useUpdateOccasion } from "../hooks/use-update-occasion";
import { OccasionForm } from "./occasion-form";

export function EditOccasionForm({ occasion }: { occasion: IOccasionsItem }) {
  const t = useTranslations("Dashboard");
  const { isPending, updateOccasion } = useUpdateOccasion(occasion.id);

  return (
    <OccasionForm
      mode="edit"
      heading={t("update-occasion-head", { name: occasion.title })}
      defaultTitle={occasion.title}
      currentImageUrl={occasion.image}
      isPending={isPending}
      onSubmit={updateOccasion}
    />
  );
}
