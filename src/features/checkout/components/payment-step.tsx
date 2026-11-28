"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

import type { ICheckoutStepProps } from "../types/checkout.types";

// TODO: owned by the Payment ticket, replace the whole file
export default function PaymentStep({ onBack }: ICheckoutStepProps) {
  const t = useTranslations("Checkout");

  return (
    <Button type="button" variant="outline" className="w-fit" onClick={onBack}>
      {t("back")}
    </Button>
  );
}
