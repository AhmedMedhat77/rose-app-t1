// features/dashboard/categories/hooks/use-update-category.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { updateCategoryAction } from "../lib/actions/category.action";

export function useUpdateCategory(id: string) {
  // Translation
  const t = useTranslations("Dashboard");

  // Navigation
  const router = useRouter();

  // Mutation
  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: async (formData: FormData) => {
      const result = await updateCategoryAction(id, formData);
      if (!result.success) throw new Error(result.message);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["categories"] });
      addToast(TOAST_STATE.Successful, t("update-category-toast"));
      router.push("/dashboard/categories");
    },
    onError: (error) => addToast(TOAST_STATE.Unsuccessful, error.message),
  });

  return { isPending, updateCategory: mutate };
}
