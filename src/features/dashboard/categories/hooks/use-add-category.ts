// features/dashboard/categories/hooks/use-add-category.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { addCategoryAction } from "../lib/actions/category.action";
import { getErrorMessage } from "../lib/utils/action-error.util";

export function useAddCategory() {
  // Translation
  const t = useTranslations("Dashboard");

  // Navigation
  const router = useRouter();

  // Mutation
  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: async (formData: FormData) => {
      const result = await addCategoryAction(formData);
      if (!result.success) throw new Error(result.message);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["categories"] });
      addToast(TOAST_STATE.Successful, t("category-added"));
      router.push("/dashboard/categories");
    },
    onError: (error) =>
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("category-failed")),
      ),
  });

  return { isPending, addCategory: mutate };
}
