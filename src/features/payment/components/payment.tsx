"use client";

import { useState } from "react";
import PaymentTitle from "./payment-title";
import cash from "@/assets/cash.png";
import creditCard from "@/assets/credit.png";

import PaymentMethodCard from "@/shared/components/payment-method-card";
import { useTranslations } from "next-intl";

export type PaymentMethod = "cash" | "stripe";

export default function Payment() {
  const t = useTranslations("payment");
  const tCheck = useTranslations("checkout");

  const [paymentMethod, setPaymentMethod] = useState<
    PaymentMethod | undefined
  >();

  const handlePayment = () => {
    if (paymentMethod === "cash") {
      console.log("Pay with Cash");
    } else {
      console.log("Pay with Stripe");
    }
  };

  return (
    <div>
      <PaymentTitle />

      <div className="grid grid-cols-2 gap-4">
        <PaymentMethodCard
          title={t("cash")}
          description={t("cashTitle")}
          image={cash}
          selected={paymentMethod === "cash"}
          onClick={() => setPaymentMethod("cash")}
        />

        <PaymentMethodCard
          title={t("creditCard")}
          description={t("creditCardTitle")}
          image={creditCard}
          selected={paymentMethod === "stripe"}
          onClick={() => setPaymentMethod("stripe")}
        />
      </div>
      <button
        className="pointer-cursor"
        type="button"
        disabled={!paymentMethod}
        onClick={handlePayment}
      >
        {tCheck("checkout")}
      </button>
    </div>
  );
}
