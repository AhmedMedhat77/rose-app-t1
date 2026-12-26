"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { deleteOccasionAction } from "../lib/actions/occasion.action";
import {
  ActionError,
  getErrorMessage,
} from "../../lib/utils/action-error.util";

export function useDeleteOccasion() {
  const t = useTranslations("Dashboard");

  const { isPending, mutate } = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteOccasionAction(id);
      if (!result.success) throw new ActionError(result.error);
    },
    onSuccess: () => {
      addToast(TOAST_STATE.Successful, t("occasion-deleted"));
    },
    onError: (error) =>
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("something-went-wrong"), t),
      ),
  });

  return { isPending, deleteOccasion: mutate };
}
