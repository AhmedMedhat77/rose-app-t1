"use client";

import { useMemo, useState, type ComponentType } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import type {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../types/checkout.types";

import Stepper from "@/features/auth/components/shared/stepper";
import ShippingStep from "./shipping-step";
import PaymentStep from "./payment-step";

import { createCheckoutSchema } from "../schemas/checkout.schema";

type CheckoutStep = {
  id: string;
  fields: (keyof ICheckoutFormValues)[];
  Component: ComponentType<ICheckoutStepProps>;
};

const STEPS: CheckoutStep[] = [
  {
    id: "shipping",
    fields: ["addressId"],
    Component: ShippingStep,
  },
  {
    id: "payment",
    fields: ["paymentMethod"],
    Component: PaymentStep,
  },
];

export default function CheckoutFlow() {
  const t = useTranslations("Checkout");

  const [stepIndex, setStepIndex] = useState(0);

  const schema = useMemo(() => createCheckoutSchema(t), [t]);

  const methods = useForm<ICheckoutFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      addressId: "",
      paymentMethod: undefined,
    },
    mode: "onChange",
  });

  const { Component, fields } = STEPS[stepIndex];

  const handleNext = async () => {
    const isValid = await methods.trigger(fields);

    if (!isValid) return;

    setStepIndex((index) => Math.min(index + 1, STEPS.length - 1));
  };

  const handleBack = () => {
    setStepIndex((index) => Math.max(index - 1, 0));
  };

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-8">
        <p className="sr-only">
          {t("stepOf", {
            current: stepIndex + 1,
            total: STEPS.length,
          })}
        </p>

        <Stepper step={stepIndex + 1} totalSteps={STEPS.length} fullWidth />

        <Component onNext={handleNext} onBack={handleBack} />
      </div>
    </FormProvider>
  );
}
