"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { registerAction } from "@/features/site/auth/actions/register.action";
import type { TRegisterFormValues } from "@/features/site/auth/lib/types";

export function useRegister() {
  const t = useTranslations("CreatePassword");

  return useMutation({
    mutationFn: async (values: TRegisterFormValues) => {
      const result = await registerAction(values);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onError: () => addToast(TOAST_STATE.Unsuccessful, t("errorToast")),
  });
}
