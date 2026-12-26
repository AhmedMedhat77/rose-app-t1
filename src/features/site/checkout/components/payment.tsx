"use client";

import { useRouter } from "@/i18n/navigation";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";

import { useCreateOrder } from "@/features/site/checkout/hooks/use-create-order";
import type { ICheckoutFormValues } from "@/features/site/checkout/lib/types/checkout.types";
import PaymentMethodCard from "@/shared/components/payment-method-card";
import { useTheme } from "@/shared/providers/theme.context";

import { INSUFFICIENT_STOCK_ERROR_PREFIX } from "../lib/constants/order-errors.constant";

export default function Payment() {
  const t = useTranslations("Checkout");

  const locale = useLocale();
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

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
      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:min-h-74.75">
        <PaymentMethodCard
          title={t("payment.cash")}
          description={t("payment.cashTitle")}
          image={`/images/cash-${isDark ? "1" : "2"}.png`}
          selected={paymentMethod === "CASH_ON_DELIVERY"}
          onClick={() => selectPaymentMethod("CASH_ON_DELIVERY")}
        />

        <PaymentMethodCard
          title={t("payment.creditCard")}
          description={t("payment.creditCardTitle")}
          image={`/images/credit-${isDark ? "1" : "2"}.png`}
          selected={paymentMethod === "CREDIT_CARD"}
          onClick={() => selectPaymentMethod("CREDIT_CARD")}
        />
      </div>

      {errors.paymentMethod && (
        <p className="mt-2 text-sm text-red-500">
          {errors.paymentMethod.message?.toString()}
        </p>
      )}

      {error && <p className="mt-4 text-sm text-red-500">{errorMessage}</p>}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="bg-bg-maroon-secondary text-text-inverse flex h-10.25 w-38 cursor-pointer items-center justify-center gap-2 rounded-[10px] p-3 disabled:cursor-not-allowed disabled:opacity-50"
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
