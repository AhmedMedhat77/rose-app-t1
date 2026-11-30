"use client";

import creditCard from "@/assets/credit.png";
import PaymentMethodCard from "@/shared/components/payment-method-card";
import { useTranslations } from "next-intl";
import { useState } from "react";

export type PaymentMethod = "cash" | "stripe";

export default function PayWithCard() {
  const t = useTranslations("payment");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  return (
    <PaymentMethodCard
      title={t("creditCard")}
      description={t("creditCardTitle")}
      image={creditCard}
      selected={paymentMethod === "stripe"}
      onClick={() => setPaymentMethod("stripe")}
    />
  );
}
