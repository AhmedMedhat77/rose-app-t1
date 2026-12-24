"use client";

import { useState } from "react";

import { BellIcon } from "lucide-react";

import { HeaderIconBadge } from "@/shared/components/header-icon-badge";
import { cn } from "@/shared/lib/utils/cn.util";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";

import type { INotificationItem } from "../lib/types/notification";
import NotificationsPanel from "./notifications-panel";

const ICON_BUTTON =
  "text-zinc-700 dark:text-text-plain hover:bg-bg-muted hover:text-text-primary dark:hover:text-text-primary flex size-9 items-center justify-center rounded-md transition-colors";

export function NotificationsMenu({ label }: { label: string }) {
  // State
  const [notifications, setNotifications] = useState<INotificationItem[]>([]);

  // Variables
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // Functions
  const markAllAsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

  const markAsRead = (id: string) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );

  const deleteOne = (id: string) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <Popover>
      <PopoverTrigger
        // The visible unread count must be part of the accessible name.
        aria-label={unreadCount > 0 ? `${label} ${unreadCount}` : label}
        className={cn(ICON_BUTTON, "relative")}
      >
        <BellIcon className="size-6" />
        <HeaderIconBadge count={unreadCount} />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-[calc(100vw-2rem)] gap-0 overflow-hidden p-0 sm:w-96"
      >
        <NotificationsPanel
          notifications={notifications}
          onClearAll={() => setNotifications([])}
          onMarkAllAsRead={markAllAsRead}
          onMarkAsRead={markAsRead}
          onDelete={deleteOne}
        />
      </PopoverContent>
    </Popover>
  );
}
