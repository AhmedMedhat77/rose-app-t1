"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { ICheckoutStepProps } from "../lib/types/checkout.types";
import Payment from "@/features/payment/components/payment";

export default function PaymentStep({ onBack }: ICheckoutStepProps) {
  const t = useTranslations("AccountDetails");

  return (
    <div className="flex flex-col gap-6">
      <Button
        type="button"
        variant="outline"
        className="w-fit"
        onClick={onBack}
      >
        {t("next")}
      </Button>

      <Payment />
    </div>
  );
}
