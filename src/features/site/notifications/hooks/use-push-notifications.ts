"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { getVapidPublicKey } from "../lib/apis/vapid-public-key-query";
import { PUSH_STATE_QUERY_KEY } from "../lib/constants/notifications-query.constant";
import {
  disablePush,
  enablePush,
  hasActiveSubscription,
  isPushSupported,
} from "../lib/utils/push.util";

type PushState = "hidden" | "unsupported" | "denied" | "off" | "on";

async function resolvePushState(): Promise<PushState> {
  if (!isPushSupported()) return "unsupported";

  const publicKey = await getVapidPublicKey();
  if (!publicKey) return "hidden";
  if (Notification.permission === "denied") return "denied";

  return (await hasActiveSubscription()) ? "on" : "off";
}

export function usePushNotifications() {
  const t = useTranslations("Header");
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: PUSH_STATE_QUERY_KEY,
    queryFn: resolvePushState,
  });

  const mutation = useMutation({
    mutationFn: async (enabled: boolean): Promise<PushState> => {
      if (!enabled) {
        await disablePush();
        return "off";
      }

      return (await enablePush()) === "denied" ? "denied" : "on";
    },
    onSuccess: (state) => {
      queryClient.setQueryData(PUSH_STATE_QUERY_KEY, state);
      if (state === "denied") {
        addToast(TOAST_STATE.Unsuccessful, t("pushDenied"));
      } else {
        addToast(
          TOAST_STATE.Successful,
          state === "on" ? t("pushEnabled") : t("pushDisabled"),
        );
      }
    },
    onError: () => {
      addToast(TOAST_STATE.Unsuccessful, t("pushError"));
    },
  });

  const state = mutation.isPending
    ? "busy"
    : query.isError || mutation.isError
      ? "error"
      : (query.data ?? "loading");

  function retry() {
    mutation.reset();
    void query.refetch();
  }

  return {
    state,
    isRetrying: query.isFetching,
    retry,
    setEnabled: mutation.mutate,
  };
}
