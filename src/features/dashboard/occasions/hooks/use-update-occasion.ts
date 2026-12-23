"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { updateOccasionAction } from "../lib/actions/occasion.action";
import {
  ActionError,
  getErrorMessage,
} from "../../lib/utils/action-error.util";

export function useUpdateOccasion(id: string) {
  const t = useTranslations("Dashboard");
  const router = useRouter();

  const { isPending, mutate } = useMutation({
    mutationFn: async (formData: FormData) => {
      const result = await updateOccasionAction(id, formData);
      if (!result.success) throw new ActionError(result.error);
    },
    onSuccess: () => {
      addToast(TOAST_STATE.Successful, t("occasion-updated"));
      router.push("/dashboard/occasions");
    },
    onError: (error) =>
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("something-went-wrong"), t),
      ),
  });

  return { isPending, updateOccasion: mutate };
}
