"use client";

import { useTranslations } from "next-intl";

import { HeaderIconBadge } from "@/shared/components/header-icon-badge";

import { useCartContext } from "@/shared/providers/cart.provider";

export default function CartCount() {
  // Translation
  const t = useTranslations("Cart");

  // Context
  const { cartLength, isCartLoading, isCartError, refetchCart } =
    useCartContext();

  return (
    <HeaderIconBadge
      count={isCartLoading ? 0 : cartLength}
      isError={isCartError}
      errorLabel={`${t("error")}. ${t("retry")}`}
      onRetry={() => void refetchCart()}
    />
  );
}
