"use client";

import { BellIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "cn";

import { useRouter } from "@/i18n/navigation";
import { Badge } from "@/shared/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";

import type { INotificationItem } from "../lib/types/notification";
import { syncPushSubscription } from "../lib/utils/push.util";
import NotificationsPanel from "./notifications-panel";
import { useSession } from "next-auth/react";
import { getSafeLink } from "../lib/utils/safe-link.util";
import {
  useNotificationsList,
  useUnreadCount,
} from "@/features/site/notifications/lib/hooks/use-notifications";
import {
  useClearAll,
  useDeleteNotification,
  useMarkAllRead,
  useMarkNotificationRead,
} from "@/features/site/notifications/lib/hooks/use-notification-mutations";

const ICON_BUTTON =
  "text-zinc-700 dark:text-text-plain flex size-9 items-center justify-center transition-colors";

export function NotificationsMenu({ label }: { label: string }) {
  const { status } = useSession();
  console.log("session status:", status);
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const { data: unreadCount = 0 } = useUnreadCount();
  const { data, isLoading } = useNotificationsList(open);

  const markRead = useMarkNotificationRead();
  const remove = useDeleteNotification();
  const markAllRead = useMarkAllRead();
  const clearAll = useClearAll();

  const isPending =
    markRead.isPending ||
    remove.isPending ||
    markAllRead.isPending ||
    clearAll.isPending;

  const notifications = data?.data ?? [];
  const total = data?.metadata.total ?? notifications.length;

  useEffect(() => {
    syncPushSubscription().catch(() => {});
  }, []);

  const handleSelect = (n: INotificationItem) => {
    if (!n.isRead) markRead.mutate(n.id);

    const target = getSafeLink(n.link);
    if (!target) return;

    setOpen(false);
    if (target.internal) router.push(target.href);
    else window.location.assign(target.href);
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
        className="w-[calc(100vw-2rem)] gap-0 overflow-hidden p-0 sm:w-96"
      >
        <NotificationsPanel
          notifications={notifications}
          total={total}
          isLoading={isLoading}
          isPending={isPending}
          onClearAll={() => clearAll.mutate()}
          onMarkAllAsRead={() => markAllRead.mutate()}
          onMarkAsRead={(id) => markRead.mutate(id)}
          onDelete={(id) => remove.mutate(id)}
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  );
}
