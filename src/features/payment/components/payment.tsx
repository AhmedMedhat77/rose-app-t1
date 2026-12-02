"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";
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
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useFormContext<ICheckoutFormValues>();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const paymentMethod = watch("paymentMethod");

  const handlePayment = handleSubmit(async (values) => {
    if (!values.addressId || !values.paymentMethod) return;

    try {
      setIsLoading(true);
      setError("");

      // 1. Create Order
      const order = await createOrder({
        addressId: values.addressId,
        paymentMethod: values.paymentMethod,
      });

      const { order: createdOrder, checkout } = order.payload;

      // 2. Cash on Delivery
      if (values.paymentMethod === "CASH_ON_DELIVERY") {
        setIsSuccess(true);
        return;
      }

      // 3. Use existing checkout if available
      if (checkout?.checkoutUrl) {
        window.location.assign(checkout.checkoutUrl);
        return;
      }

      // 4. Create Stripe Checkout Session
      const session = await createCheckoutSession({
        orderId: createdOrder.id,
      });

      // 5. Redirect to Stripe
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

  // Cash on Delivery success
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 py-10">
        <h2 className="text-xl font-semibold">Order created successfully!</h2>
        <p>Your order will be paid on delivery.</p>
      </div>
    );
  }

  return (
    <div>
      <PaymentTitle />

      <div className="grid grid-cols-2 gap-4">
        <PaymentMethodCard
          title={t("cash")}
          description={t("cashTitle")}
          image={cash}
          selected={paymentMethod === "CASH_ON_DELIVERY"}
          onClick={() => {
            setError("");
            setValue("paymentMethod", "CASH_ON_DELIVERY", {
              shouldDirty: true,
              shouldValidate: true,
            });
          }}
        />

        <PaymentMethodCard
          title={t("creditCard")}
          description={t("creditCardTitle")}
          image={creditCard}
          selected={paymentMethod === "CREDIT_CARD"}
          onClick={() => {
            setError("");
            setValue("paymentMethod", "CREDIT_CARD", {
              shouldDirty: true,
              shouldValidate: true,
            });
          }}
        />
      </div>

      {errors.paymentMethod && (
        <p className="mt-2 text-sm text-red-500">
          {errors.paymentMethod.message?.toString()}
        </p>
      )}

      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

      <div className="text-text-inverse mt-6 flex cursor-pointer items-center justify-end gap-4">
        <button
          type="button"
          className="bg-bg-maroon-secondary text-text-inverse flex h-[41px] w-[152px] cursor-pointer items-center justify-center rounded-[10px] p-3"
          disabled={!paymentMethod || isLoading}
          onClick={handlePayment}
        >
          {isLoading ? "Processing..." : tCheck("checkout")}
        </button>

        {locale === "ar" ? <ArrowLeft /> : <ArrowRight />}
      </div>
    </div>
  );
}
