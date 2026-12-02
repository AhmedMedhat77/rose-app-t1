"use client";

import { useMemo, useState, type ComponentType } from "react";
import { FormProvider, useForm } from "react-hook-form";

import type {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../types/checkout.types";
import Stepper from "@/features/auth/components/shared/stepper";
import { useTranslations } from "next-intl";
import ShippingStep from "./shipping-step";
import PaymentStep from "./payment-step";
import { createCheckoutSchema } from "../schemas/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";

type CheckoutStep = {
  id: string;
  fields: (keyof ICheckoutFormValues)[]; //"addressId" | "paymentMethod";
  Component: ComponentType<ICheckoutStepProps>;
};

const STEPS: CheckoutStep[] = [
  { id: "shipping", fields: ["addressId"], Component: ShippingStep },
  { id: "payment", fields: ["paymentMethod"], Component: PaymentStep },
];

export default function CheckoutFlow() {
  // Translations
  const t = useTranslations("Checkout");
  // State
  const [stepIndex, setStepIndex] = useState(0);
  // Schema
  const schema = useMemo(() => createCheckoutSchema(t), [t]);
  // Form (shared by all steps)
  const methods = useForm<ICheckoutFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { addressId: "", paymentMethod: undefined },
  });
  // Variables
  const { Component, fields } = STEPS[stepIndex];

  // Handlers
  const handleNext = async () => {
    const isValid = await methods.trigger(fields);
    console.log(
      "isValid:",
      isValid,
      "value:",
      methods.getValues("addressId"),
      "error:",
      methods.getFieldState("addressId").error,
    );
    if (!isValid) return;

    setStepIndex((index) => Math.min(index + 1, STEPS.length - 1));
  };

  const handleBack = () => setStepIndex((index) => Math.max(index - 1, 0));

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-8">
        <p className="sr-only">
          {t("stepOf", { current: stepIndex + 1, total: STEPS.length })}
        </p>
        <Stepper step={stepIndex + 1} totalSteps={STEPS.length} fullWidth />
        <Component onNext={handleNext} onBack={handleBack} />
      </div>
    </FormProvider>
  );
}
