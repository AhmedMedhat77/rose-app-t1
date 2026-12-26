"use client";

import { Button } from "@/shared/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export default function PaymentTitle({ onBack }: { onBack: () => void }) {
  const t = useTranslations("paymentMethod");
  const tBack = useTranslations("back");
  const locale = useLocale();

  return (
    <div className="flex items-center gap-5 pb-5">
      <Button
        variant="ghost"
        onClick={onBack}
        className="bg-bg-muted text-text-plain flex w-fit items-center gap-2 rounded-xl p-2 text-sm leading-[150%] font-semibold tracking-normal"
      >
        {locale === "ar" ? (
          <ArrowRight className="self-center" size={20} />
        ) : (
          <ArrowLeft className="self-center" size={20} />
        )}

        {tBack("back")}
      </Button>

      <h2 className="font-primary text-[30px] leading-none font-semibold tracking-normal">
        {t("paymentMethod")}
      </h2>
    </div>
  );
}
