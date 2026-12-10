"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { ICheckoutStepProps } from "../lib/types/checkout.types";

export default function PaymentStep({ onBack }: ICheckoutStepProps) {
  const t = useTranslations("Checkout");

  return (
    <Button type="button" variant="outline" className="w-fit" onClick={onBack}>
      {t("back")}
    </Button>
  );
}
