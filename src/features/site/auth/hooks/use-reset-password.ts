"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";
import { resetPasswordAction } from "../actions/reset-password.action";
import type { TResetPasswordPayload } from "../lib/types";

export function useResetPassword() {
  const t = useTranslations("ResetPassword");

  return useMutation({
    mutationFn: async ({ token, ...values }: TResetPasswordPayload) => {
      const result = await resetPasswordAction(token, values);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onError: () => addToast(TOAST_STATE.Unsuccessful, t("errorToast")),
  });
}
