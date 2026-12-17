"use client";

import { useTranslations } from "next-intl";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { useCartContext } from "../context/cart-provider";

export default function CartCount() {
  const t = useTranslations("Cart");

  // Context
  const { cartLength, isCartError, refetchCart } = useCartContext();

  if (isCartError) {
    const retryLabel = `${t("error")}. ${t("retry")}`;

    return (
      <Button
        type="button"
        size="icon-xs"
        variant="destructive"
        aria-label={retryLabel}
        title={retryLabel}
        onClick={() => void refetchCart()}
        className="absolute inset-e-0 -top-1 size-3.5 rounded-full p-0"
      >
        !
      </Button>
    );
  }

  if (cartLength <= 0) return null;

  return (
    <Badge className="bg-bg-danger dark:bg-bg-danger text-text-inverse dark:text-secondary-foreground absolute inset-e-0 -top-1 flex size-3.5 items-center justify-center rounded-full">
      {cartLength > 99 ? "99+" : cartLength}
    </Badge>
  );
}
