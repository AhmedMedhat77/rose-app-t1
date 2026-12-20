"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import {
  type Step,
  useRegisterFlow,
} from "@/features/site/auth/store/register-flow.store";

import ConfirmEmailVerificationForm from "./confirm-email-verification-form";
import CreatePasswordForm from "./create-password-form";
import AccountDetailsForm from "./details-form";
import RegisterSuccess from "./register-success";
import SendEmailVerificationForm from "./send-email-form";
import FormDivider from "./shared/form-divider";
import FormTitle from "./shared/form-title";
import Stepper from "../../../../shared/components/stepper";

const STEP_NUMBER: Record<Step, number> = {
  email: 1,
  otp: 2,
  details: 3,
  password: 4,
};

export default function RegisterFlow() {
  // Translation
  const t = useTranslations("RegisterFlow");

  // State
  const { step, email, details, ready, update, reset } = useRegisterFlow();
  const [isRegistered, setIsRegistered] = useState(false);

  // Variables
  const currentStep: Step = !email
    ? "email"
    : step === "password" && !details
      ? "details"
      : step;
  const isEmailStep = currentStep === "email";

  // Functions
  function renderStep() {
    switch (currentStep) {
      case "email":
        return (
          <SendEmailVerificationForm
            defaultEmail={email}
            onSent={(value) => update({ email: value, step: "otp" })}
          />
        );

      case "otp":
        return (
          <ConfirmEmailVerificationForm
            defaultEmail={email}
            onConfirmed={() => update({ step: "details" })}
            onEdit={() => update({ step: "email" })}
          />
        );

      case "details":
        return (
          <AccountDetailsForm
            defaultValues={details}
            onContinue={(values) =>
              update({ details: values, step: "password" })
            }
          />
        );

      case "password":
        return (
          details && (
            <CreatePasswordForm
              email={email}
              details={details}
              onBack={() => update({ step: "details" })}
              onRegistered={() => {
                reset();
                setIsRegistered(true);
              }}
            />
          )
        );
    }
  }

  if (!ready) return <h1 className="sr-only">{t("header")}</h1>;
  if (isRegistered) return <RegisterSuccess />;

  return (
    <div className="w-full">
      <FormTitle title={t("header")} />

      <div className="flex flex-col gap-9">
        {!isEmailStep && (
          <Stepper step={STEP_NUMBER[currentStep]} totalSteps={4} fullWidth />
        )}

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            {!isEmailStep && (
              <h2 className="text-text-plain text-3xl font-bold">
                {t("title")}
              </h2>
            )}
            {renderStep()}
          </div>

          {!isEmailStep && (
            <>
              <FormDivider />
              <p className="text-text-plain pt-4 text-center text-sm font-medium">
                {t("needHelp")}{" "}
                <a
                  href="#"
                  className="text-text-primary font-bold hover:underline"
                >
                  {t("contactUs")}
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
