"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addToast } from "@/shared/ui/toast";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { TCreateAddressPayload } from "../lib/types/addresses.types";
import { createAddressAction } from "../lib/actions/create-address.action";
import { addressesKeys } from "@/shared/lib/constants/addresses-keys.constant";
import { useTranslations } from "next-intl";

export function useCreateAddress() {
  const queryClient = useQueryClient();
  const t = useTranslations("Addresses");

  return useMutation({
    mutationFn: (payload: TCreateAddressPayload) =>
      createAddressAction(payload),

    onSuccess: async (result) => {
      if (!result.success) {
        addToast(TOAST_STATE.Unsuccessful, t("createFailed"));
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: addressesKeys.lists(),
      });
    },

    onError: () => {
      addToast(TOAST_STATE.Unsuccessful, t("createFailed"));
    },
  });
}
