"use client";

import cash from "@/assets/cash.png";
import { useTranslations } from "next-intl";
import PaymentMethodCard from "@/shared/components/payment-method-card";
import { useState } from "react";

export type PaymentMethod = "cash" | "stripe";

export default function PayWithCash() {
  const t = useTranslations("payment");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  return (
    <PaymentMethodCard
      title={t("cash")}
      description={t("cashTitle")}
      image={cash}
      selected={paymentMethod === "cash"}
      onClick={() => setPaymentMethod("cash")}
    />
  );
}
