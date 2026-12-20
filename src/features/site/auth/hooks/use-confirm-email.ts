"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";
import { confirmEmailAction } from "../actions/confirm-email.action";
import type { TConfirmEmailFormValues } from "../lib/types";

export function useConfirmEmail() {
  const t = useTranslations("ConfirmEmailVerification");

  return useMutation({
    mutationFn: async (values: TConfirmEmailFormValues) => {
      const result = await confirmEmailAction(values);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onError: () => addToast(TOAST_STATE.Unsuccessful, t("errorToast")),
  });
}
