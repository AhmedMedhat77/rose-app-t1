"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { DASHBOARD_QUERY_KEYS } from "../../lib/constants/dashboard-query-keys.constant";

import { deleteCategoryAction } from "../lib/actions/category.action";
import {
  ActionError,
  getErrorMessage,
} from "../../lib/utils/action-error.util";

export function useDeleteCategory() {
  const t = useTranslations("Dashboard");
  const queryClient = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteCategoryAction(id);
      if (!result.success) throw new ActionError(result.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: DASHBOARD_QUERY_KEYS.overview,
      });
      addToast(TOAST_STATE.Successful, t("category-deleted"));
    },
    onError: (error) =>
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("something-went-wrong"), t),
      ),
  });

  return { isPending, deleteCategory: mutate };
}
