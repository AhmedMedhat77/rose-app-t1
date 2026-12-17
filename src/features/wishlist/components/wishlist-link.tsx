"use client";

import { cn } from "cn";
import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { useWishlistCount } from "../hooks/use-wishlist-count";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

const MAX_BADGE_COUNT = 99;

type WishlistLinkProps = {
  className?: string;
};

export function WishlistLink({ className }: WishlistLinkProps) {
  const t = useTranslations("Wishlist");
  const { count, isLoading, isError, refetch } = useWishlistCount();

  const label =
    count > 0 ? `${t("title")} (${t("count", { count })})` : t("title");
  const retryLabel = `${t("error")}. ${t("retry")}`;

  return (
    <div className={cn("relative", className)}>
      <Link
        href="/wishlist"
        aria-label={isError ? `${t("title")}: ${t("error")}` : label}
        className="flex size-full items-center justify-center"
      >
        <Heart aria-hidden="true" />
      </Link>

      {isLoading && (
        <Badge
          aria-label={t("loading")}
          className="bg-bg-danger dark:bg-bg-danger text-text-inverse dark:text-secondary-foreground absolute inset-e-0 -top-1 flex size-3.5 items-center justify-center rounded-full"
        >
          …
        </Badge>
      )}

      {isError && (
        <Button
          type="button"
          size="icon-xs"
          variant="destructive"
          aria-label={retryLabel}
          title={retryLabel}
          onClick={() => void refetch()}
          className="absolute inset-e-0 -top-1 size-3.5 rounded-full p-0"
        >
          !
        </Button>
      )}

      {!isLoading && !isError && count > 0 && (
        <Badge className="bg-bg-danger dark:bg-bg-danger text-text-inverse dark:text-secondary-foreground absolute inset-e-0 -top-1 flex size-3.5 items-center justify-center rounded-full">
          {count > MAX_BADGE_COUNT ? `${MAX_BADGE_COUNT}+` : count}
        </Badge>
      )}
    </div>
  );
}
