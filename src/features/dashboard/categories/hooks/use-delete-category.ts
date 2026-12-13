"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { deleteCategoryAction } from "../lib/actions/category.action";
import { ActionError, getErrorMessage } from "../lib/utils/action-error.util";

export function useDeleteCategory() {
  // Translation
  const t = useTranslations("Dashboard");

  // Navigation
  const router = useRouter();

  // Mutation
  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteCategoryAction(id);
      if (!result.success) throw new ActionError(result.message);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["categories"] });
      addToast(TOAST_STATE.Successful, t("category-deleted"));
      router.refresh();
    },
    onError: (error) =>
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("something-went-wrong")),
      ),
  });

  return { isPending, deleteCategory: mutate };
}
