"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";
import { forgotPasswordAction } from "../actions/forgot-password.action";
import type { TForgotPasswordPayload } from "../lib/types";

export function useForgotPassword() {
  const t = useTranslations("ForgotPassword");

  return useMutation({
    mutationFn: async ({ redirectUrl, ...values }: TForgotPasswordPayload) => {
      const result = await forgotPasswordAction(values, redirectUrl);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onError: () => addToast(TOAST_STATE.Unsuccessful, t("errorToast")),
  });
}
