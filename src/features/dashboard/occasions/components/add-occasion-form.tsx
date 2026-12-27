"use client";

import { useTranslations } from "next-intl";

import { useAddOccasion } from "../hooks/use-add-occasion";
import { OccasionForm } from "./occasion-form";

export function AddOccasionForm() {
  const t = useTranslations("Dashboard");
  const { isPending, addOccasion } = useAddOccasion();

  return (
    <OccasionForm
      mode="add"
      heading={t("add-occasion")}
      isPending={isPending}
      onSubmit={addOccasion}
    />
  );
}
