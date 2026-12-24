"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowLeft } from "lucide-react";

import { useRouter } from "@/i18n/navigation";

import PaymentMethodCard from "@/shared/components/payment-method-card";

import cash from "@/assets/cash.png";
import creditCard from "@/assets/credit.png";

import { useCreateOrder } from "@/features/site/checkout/hooks/use-create-order";
import { ICheckoutFormValues } from "@/features/site/checkout/lib/types/checkout.types";

import { INSUFFICIENT_STOCK_ERROR_PREFIX } from "../lib/constants/order-errors.constant";

export default function Payment() {
  const t = useTranslations("Checkout");

  const locale = useLocale();
  const router = useRouter();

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

  const { mutateAsync: createOrder, isPending, error } = useCreateOrder();
  const stockErrorProduct =
    error instanceof Error &&
    error.message.startsWith(INSUFFICIENT_STOCK_ERROR_PREFIX)
      ? error.message.slice(INSUFFICIENT_STOCK_ERROR_PREFIX.length).trim()
      : "";
  const errorMessage = stockErrorProduct
    ? t("insufficientStock", { productName: stockErrorProduct })
    : t("error");

  const selectPaymentMethod = (
    method: ICheckoutFormValues["paymentMethod"],
  ) => {
    setValue("paymentMethod", method, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const handlePayment = handleSubmit(async (values) => {
    if (!values.addressId || !values.paymentMethod) return;

    try {
      const result = await createOrder({
        addressId: values.addressId,
        paymentMethod: values.paymentMethod,
      });

      if (result.paymentMethod === "CASH_ON_DELIVERY") {
        router.push("/orders");
        return;
      }

      if (!result.checkoutUrl) {
        throw new Error("Unable to create Stripe checkout session");
      }

      window.location.assign(result.checkoutUrl);
    } catch {
      // Mutation errors are displayed by the payment form.
    }
  });

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <PaymentMethodCard
          title={t("payment.cash")}
          description={t("payment.cashTitle")}
          image={cash}
          selected={paymentMethod === "CASH_ON_DELIVERY"}
          onClick={() => selectPaymentMethod("CASH_ON_DELIVERY")}
        />

        <PaymentMethodCard
          title={t("payment.creditCard")}
          description={t("payment.creditCardTitle")}
          image={creditCard}
          selected={paymentMethod === "CREDIT_CARD"}
          onClick={() => selectPaymentMethod("CREDIT_CARD")}
        />
      </div>

      {errors.paymentMethod && (
        <p className="dark:text-text-danger mt-2 text-sm text-red-500">
          {errors.paymentMethod.message?.toString()}
        </p>
      )}

      {error && (
        <p className="dark:text-text-danger mt-4 text-sm text-red-500">
          {errorMessage}
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="bg-bg-maroon-secondary text-text-inverse enabled:hover:bg-bg-primary-saturated flex h-[41px] w-[152px] cursor-pointer items-center justify-center gap-2 rounded-[10px] p-3 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!paymentMethod || isPending}
          onClick={handlePayment}
        >
          {isPending ? (
            t("processing")
          ) : (
            <>
              {t("checkout")}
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
