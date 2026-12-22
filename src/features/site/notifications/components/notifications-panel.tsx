"use client";

import {
  BellOff,
  BrushCleaning,
  Check,
  CheckCheck,
  EllipsisVertical,
  Trash2,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/shared/lib/utils/cn.util";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";

import type { INotificationItem } from "../lib/types/notification";

interface NotificationsPanelProps {
  notifications?: INotificationItem[];
  total?: number;
  isLoading?: boolean;
  isPending?: boolean;
  onClearAll?: () => void;
  onMarkAllAsRead?: () => void;
  onMarkAsRead?: (id: string) => void;
  onDelete?: (id: string) => void;
  onSelect?: (notification: INotificationItem) => void;
  className?: string;
}

const actionClass =
  "h-auto gap-2 px-1 py-1 text-text-plain bg-transparent hover:bg-transparent hover:text-text-default";

export default function NotificationsPanel({
  notifications = [],
  total = notifications.length,
  isLoading = false,
  isPending = false,
  onClearAll,
  onMarkAllAsRead,
  onMarkAsRead,
  onDelete,
  onSelect,
  className,
}: NotificationsPanelProps) {
  const t = useTranslations("NotificationsPanel");
  const isEmpty = notifications.length === 0;

  return (
    <Card
      aria-label={t("title")}
      className={cn(
        "bg-bg-plain flex flex-col gap-0 overflow-hidden border-0 p-0 shadow-2xl",
        className,
      )}
    >
      {/* Header */}
      <header className="bg-maroon-700 dark:bg-soft-pink-200 px-4 py-4">
        <h2 className="text-text-inverse text-xl leading-tight font-bold">
          {t("title")}
          {!isEmpty && ` (${total})`}
        </h2>
      </header>

      {/* Actions */}
      <div className="border-border-inverse flex items-center justify-between border-b px-5 py-3">
        <Button
          variant="ghost"
          className={actionClass}
          disabled={isPending || isEmpty}
          onClick={onClearAll}
        >
          <BrushCleaning className="size-4 dark:text-zinc-400" />
          {t("clearAll")}
        </Button>

        <Button
          variant="ghost"
          className={actionClass}
          disabled={isPending || isEmpty}
          onClick={onMarkAllAsRead}
        >
          <CheckCheck className="size-4 dark:text-zinc-400" />
          {t("markAllAsRead")}
        </Button>
      </div>

      {/* Body */}
      <div
        className={cn(
          "flex flex-1 flex-col items-center dark:bg-zinc-900",
          isEmpty ? "justify-center gap-4 p-6" : "max-h-80 overflow-y-auto",
        )}
      >
        {isLoading ? (
          <p className="text-text-soft text-sm">{t("loading")}</p>
        ) : isEmpty ? (
          <>
            <BellOff className="text-text-soft size-20" strokeWidth={1.25} />
            <p className="text-text-soft text-xl">{t("empty")}</p>
          </>
        ) : (
          <ul className="w-full">
            {notifications.map((notification) => (
              <li
                key={notification.id}
                className={cn(
                  "border-border-inverse flex items-start gap-2 border-b px-4 py-3",
                  notification.isRead && "bg-zinc-300 dark:bg-zinc-800",
                )}
              >
                <button
                  type="button"
                  onClick={() => onSelect?.(notification)}
                  className="flex-1 text-start"
                >
                  <span
                    className={cn(
                      "block text-sm",
                      notification.isRead
                        ? "text-text-soft font-normal dark:text-zinc-50"
                        : "font-bold",
                    )}
                  >
                    {notification.title}
                  </span>
                  <span className="text-text-soft line-clamp-2 block text-xs dark:text-zinc-400">
                    {notification.message}
                  </span>
                </button>

                <Popover>
                  <PopoverTrigger
                    aria-label={t("options")}
                    className="text-text-soft hover:text-zinc-700"
                  >
                    <EllipsisVertical className="size-5" />
                  </PopoverTrigger>
                  <PopoverContent align="end" className="gap-1 p-1">
                    <button
                      type="button"
                      disabled={notification.isRead || isPending}
                      onClick={() => onMarkAsRead?.(notification.id)}
                      className="hover:bg-bg-muted flex items-center gap-2 rounded-md px-2 py-1.5 text-sm disabled:cursor-not-allowed disabled:text-zinc-400 disabled:hover:bg-transparent"
                    >
                      <Check className="size-4" />
                      {t("markAsRead")}
                    </button>
                    <Button
                      type="button"
                      disabled={isPending}
                      onClick={() => onDelete?.(notification.id)}
                      className="text-text-danger flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-zinc-100 disabled:opacity-50"
                    >
                      <Trash2 className="size-4" />
                      {t("delete")}
                    </Button>
                  </PopoverContent>
                </Popover>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
