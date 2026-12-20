"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { deleteAddressAction } from "../lib/actions/delete-address.action";
import { addressesKeys } from "@/shared/lib/constants/addresses-keys.constant";

export function useDeleteAddress() {
  const queryClient = useQueryClient();
  const t = useTranslations("Addresses");

  return useMutation({
    mutationFn: (id: string) => deleteAddressAction(id),

    onSuccess: async (result, id) => {
      if (!result.success) {
        addToast(TOAST_STATE.Unsuccessful, t("deleteFailed"));
        return;
      }

      queryClient.removeQueries({
        queryKey: addressesKeys.detail(id),
        exact: true,
      });

      await queryClient.invalidateQueries({
        queryKey: addressesKeys.lists(),
      });
    },

    onError: () => {
      addToast(TOAST_STATE.Unsuccessful, t("deleteFailed"));
    },
  });
}
