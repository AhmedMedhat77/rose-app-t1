"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { sendEmailVerificationAction } from "@/features/site/auth/actions/send-email-verification.action";
import type { TSendEmailVerificationValues } from "@/features/site/auth/lib/types";

import { markOtpSent } from "../lib/utils/otp-cooldown.util";

export function useSendEmailVerification() {
  const t = useTranslations("SendEmailVerification");

  return useMutation({
    mutationFn: async (values: TSendEmailVerificationValues) => {
      const result = await sendEmailVerificationAction(values);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: (_result, values) => markOtpSent(values.email),
    onError: () => addToast(TOAST_STATE.Unsuccessful, t("errorToast")),
  });
}
