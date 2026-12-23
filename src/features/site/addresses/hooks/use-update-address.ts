"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { updateAddressAction } from "../lib/actions/update-address.action";
import { addressesKeys } from "@/shared/lib/constants/addresses-keys.constant";
import type { TUpdateAddressPayload } from "../lib/types/addresses.types";

interface IUpdateAddressVariables {
  id: string;
  payload: TUpdateAddressPayload;
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();
  const t = useTranslations("Addresses");

  return useMutation({
    mutationFn: ({ id, payload }: IUpdateAddressVariables) =>
      updateAddressAction(id, payload),

    onSuccess: async (result, variables) => {
      if (!result.success) {
        addToast(TOAST_STATE.Unsuccessful, t("updateFailed"));
        return;
      }

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: addressesKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: addressesKeys.detail(variables.id),
        }),
      ]);
    },

    onError: () => {
      addToast(TOAST_STATE.Unsuccessful, t("updateFailed"));
    },
  });
}
