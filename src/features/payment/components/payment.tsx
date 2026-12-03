"use client";

import { useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";

import PaymentTitle from "./payment-title";
import PaymentMethodCard from "@/shared/components/payment-method-card";

import { ArrowRight, ArrowLeft } from "lucide-react";

import cash from "@/assets/cash.png";
import creditCard from "@/assets/credit.png";

import type { ICheckoutFormValues } from "@/features/checkout/types/checkout.types";

import { createOrder } from "@/features/orders/apis/post-api-order";
import { createCheckoutSession } from "../services/payment.services";

export default function Payment() {
  const t = useTranslations("payment");
  const tCheck = useTranslations("checkout");
  const locale = useLocale();

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useFormContext<ICheckoutFormValues>();

  const paymentMethod = useWatch({
    control,
    name: "paymentMethod",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = handleSubmit(async (values) => {
    if (!values.addressId || !values.paymentMethod) return;

    try {
      setIsLoading(true);
      setError("");

      const response = await createOrder({
        addressId: values.addressId,
        paymentMethod: values.paymentMethod,
      });

      const { order: createdOrder, checkout } = response.payload;

      if (values.paymentMethod === "CASH_ON_DELIVERY") {
        setIsSuccess(true);
        return;
      }

      if (checkout?.checkoutUrl) {
        window.location.assign(checkout.checkoutUrl);
        return;
      }

      const session = await createCheckoutSession({
        orderId: createdOrder.id,
      });

      window.location.assign(session.payload.checkoutUrl);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  });

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 py-10">
        <h2 className="text-xl font-semibold">Order created successfully!</h2>
        <p>Your order will be paid on delivery.</p>
      </div>
    );
  }

  const selectPaymentMethod = (
    method: ICheckoutFormValues["paymentMethod"],
  ) => {
    setError("");

    setValue("paymentMethod", method, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  return (
    <div>
      <PaymentTitle />

      <div className="grid grid-cols-2 gap-4">
        <PaymentMethodCard
          title={t("cash")}
          description={t("cashTitle")}
          image={cash}
          selected={paymentMethod === "CASH_ON_DELIVERY"}
          onClick={() => selectPaymentMethod("CASH_ON_DELIVERY")}
        />

        <PaymentMethodCard
          title={t("creditCard")}
          description={t("creditCardTitle")}
          image={creditCard}
          selected={paymentMethod === "CREDIT_CARD"}
          onClick={() => selectPaymentMethod("CREDIT_CARD")}
        />
      </div>

      {errors.paymentMethod && (
        <p className="mt-2 text-sm text-red-500">
          {errors.paymentMethod.message?.toString()}
        </p>
      )}

      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="bg-bg-maroon-secondary text-text-inverse flex h-[41px] w-[152px] cursor-pointer items-center justify-center gap-2 rounded-[10px] p-3 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!paymentMethod || isLoading}
          onClick={handlePayment}
        >
          {isLoading ? (
            "Processing..."
          ) : (
            <>
              {tCheck("checkout")}
              {locale === "ar" ? (
                <ArrowLeft size={18} />
              ) : (
                <ArrowRight size={18} />
              )}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
