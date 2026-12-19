"use client";

import { Link } from "@/i18n/navigation";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";

import { HeaderIconBadge } from "@/shared/components/header-icon-badge";
import { cn } from "@/shared/lib/utils/cn.util";

import { useWishlistCount } from "../hooks/use-wishlist-count";

type WishlistLinkProps = {
  className?: string;
};

export function WishlistLink({ className }: WishlistLinkProps) {
  // Translation
  const t = useTranslations("Wishlist");

  // Hooks
  const { count, isLoading, isError, refetch } = useWishlistCount();

  // Variables
  const label =
    count > 0 ? `${t("title")} (${t("count", { count })})` : t("title");

  return (
    <div className={cn("relative", className)}>
      <Link
        href="/wishlist"
        aria-label={isError ? `${t("title")}: ${t("error")}` : label}
        className="flex size-full items-center justify-center"
      >
        <Heart aria-hidden="true" />
      </Link>

      <HeaderIconBadge
        count={isLoading ? 0 : count}
        isError={isError}
        errorLabel={`${t("error")}. ${t("retry")}`}
        onRetry={() => void refetch()}
      />
    </div>
  );
}
