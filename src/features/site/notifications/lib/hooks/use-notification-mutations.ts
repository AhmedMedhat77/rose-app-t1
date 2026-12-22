"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import {
  clearAllNotificationsAction,
  deleteNotificationAction,
  markAllNotificationsReadAction,
  markNotificationReadAction,
} from "../actions/notifications.actions";
import { NOTIFICATIONS_KEY } from "./use-notifications";
import { TActionResult } from "@/shared/lib/types/action-result";

async function unwrap(request: Promise<TActionResult>) {
  const result = await request;
  if (!result.success) throw new Error(result.message);
}

function useNotificationMutation<TVariables = void>(
  action: (variables: TVariables) => Promise<TActionResult>,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: TVariables) => unwrap(action(variables)),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY }),
    onError: (error) => addToast(TOAST_STATE.Unsuccessful, error.message),
  });
}

export const useMarkNotificationRead = () =>
  useNotificationMutation((id: string) => markNotificationReadAction(id));

export const useDeleteNotification = () =>
  useNotificationMutation((id: string) => deleteNotificationAction(id));

export const useMarkAllRead = () =>
  useNotificationMutation(() => markAllNotificationsReadAction());

export const useClearAll = () =>
  useNotificationMutation(() => clearAllNotificationsAction());
