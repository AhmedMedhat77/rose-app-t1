"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { DASHBOARD_QUERY_KEYS } from "../../lib/constants/dashboard-query-keys.constant";

import { updateCategoryAction } from "../lib/actions/category.action";
import {
  ActionError,
  getErrorMessage,
} from "../../lib/utils/action-error.util";

export function useUpdateCategory(id: string) {
  const t = useTranslations("Dashboard");
  const queryClient = useQueryClient();

  const router = useRouter();

  const { isPending, mutate } = useMutation({
    mutationFn: async (formData: FormData) => {
      const result = await updateCategoryAction(id, formData);
      if (!result.success) throw new ActionError(result.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: DASHBOARD_QUERY_KEYS.overview,
      });
      addToast(TOAST_STATE.Successful, t("update-category-toast"));
      router.push("/dashboard/categories");
    },
    onError: (error) =>
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("something-went-wrong"), t),
      ),
  });

  return { isPending, updateCategory: mutate };
}
