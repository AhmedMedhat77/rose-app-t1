"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { deleteProductAction } from "../lib/actions/delete-product.action";

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  const t = useTranslations("Dashboard");

  const mutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteProductAction(id);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: async () => {
      addToast(TOAST_STATE.Successful, t("product-deleted"));

      await queryClient.invalidateQueries({
        queryKey: ["allProducts"],
      });
    },

    onError: () => {
      addToast(TOAST_STATE.Unsuccessful, t("delete-product-failed"));
    },
  });

  return {
    deleteProduct: mutation.mutate,
    isPending: mutation.isPending,
  };
}
