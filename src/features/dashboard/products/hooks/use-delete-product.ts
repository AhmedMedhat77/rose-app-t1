"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { DASHBOARD_QUERY_KEYS } from "../../lib/constants/dashboard-query-keys.constant";

import { deleteProductAction } from "../lib/actions/product.action";

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const t = useTranslations("Dashboard");

  const { isPending, mutate } = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteProductAction(id);

      if (!result.success) {
        throw new Error(result.message);
      }
    },

    onSuccess: () => {
      router.refresh();

      queryClient.invalidateQueries({
        queryKey: DASHBOARD_QUERY_KEYS.overview,
      });

      addToast(TOAST_STATE.Successful, t("product-deleted"));
    },

    onError: () => {
      addToast(TOAST_STATE.Unsuccessful, t("delete-product-failed"));
    },
  });

  return {
    isPending,
    deleteProduct: mutate,
  };
}
