"use client";

import { useQueryClient } from "@tanstack/react-query";
import { BellIcon } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { cn } from "cn";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { Badge } from "@/shared/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { addToast } from "@/shared/ui/toast";

import {
  clearAllNotificationsAction,
  deleteNotificationAction,
  markAllNotificationsReadAction,
  markNotificationReadAction,
} from "../lib/actions/notifications.actions";
import {
  NOTIFICATIONS_KEY,
  useNotificationsList,
  useUnreadCount,
} from "../lib/hooks/use-notifications";
import type {
  INotificationItem,
  TActionResult,
} from "../lib/types/notification";
import { syncPushSubscription } from "../lib/utils/push.util";
import NotificationsPanel from "./notifications-panel";

const ICON_BUTTON =
  "text-zinc-700 dark:text-text-plain  flex size-9 items-center justify-center transition-colors";

export function NotificationsMenu({ label }: { label: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const { data: unreadCount = 0 } = useUnreadCount();
  const { data, isLoading } = useNotificationsList(open);

  const notifications = data?.data ?? [];
  const total = data?.metadata.total ?? notifications.length;

  useEffect(() => {
    syncPushSubscription().catch(() => {});
  }, []);

  const run = (action: () => Promise<TActionResult>) => {
    startTransition(async () => {
      const result = await action();

      if (!result.ok) {
        addToast(TOAST_STATE.Unsuccessful, result.message);
        return;
      }

      await queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY });
    });
  };

  const handleSelect = (n: INotificationItem) => {
    if (!n.isRead) run(() => markNotificationReadAction(n.id));

    if (n.link) {
      setOpen(false);
      if (n.link.startsWith("/")) router.push(n.link);
      else window.location.assign(n.link);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={label}
        className={cn(ICON_BUTTON, "relative")}
      >
        <BellIcon />
        {unreadCount > 0 && (
          <Badge className="bg-bg-danger dark:bg-bg-danger text-text-inverse dark:text-secondary-foreground absolute inset-e-0 -top-1 flex size-3.5 items-center justify-center rounded-full">
            {unreadCount > 9 ? "9+" : unreadCount}
          </Badge>
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="border-0 bg-transparent p-0 shadow-none"
      >
        <NotificationsPanel
          notifications={notifications}
          total={total}
          isLoading={isLoading}
          isPending={isPending}
          onClearAll={() => run(clearAllNotificationsAction)}
          onMarkAllAsRead={() => run(markAllNotificationsReadAction)}
          onMarkAsRead={(id) => run(() => markNotificationReadAction(id))}
          onDelete={(id) => run(() => deleteNotificationAction(id))}
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  );
}
