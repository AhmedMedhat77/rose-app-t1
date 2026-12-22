"use client";

import { useState } from "react";
import { LoaderCircle, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";

import { useCartContext } from "@/shared/providers/cart.provider";
import { CART_ERROR } from "@/shared/lib/constants/cart-errors.constant";
import type { IGuestCartProduct } from "@/shared/lib/types/cart.types";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { Button } from "@/shared/ui/button";
import { addToast } from "@/shared/ui/toast";
import { fetchProduct } from "@/shared/lib/apis/product-query";
import { cn } from "cn";

// types
interface IAddToCartButtonProps {
  product: IGuestCartProduct;
  quantity?: number;
  variant?: "icon" | "full";
  isPopular?: boolean;
  className?: string;
  disabled?: boolean;
  onError?: (error: unknown) => void;
}

interface ICartIconProps {
  isAdding: boolean;
  productQuantity: number;
}

// The spinner replaces the cart icon, so the button keeps its size while adding.
function CartIcon({ isAdding, productQuantity }: ICartIconProps) {
  if (isAdding) {
    return <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />;
  }

  return (
    <span className="relative flex items-center justify-center">
      <ShoppingCart aria-hidden="true" size={20} />

      {productQuantity > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold"
        >
          {productQuantity}
        </span>
      )}
    </span>
  );
}

export default function AddToCartButton({
  product,
  quantity = 1,
  variant = "icon",
  isPopular = false,
  className,
  disabled = false,
  onError,
}: IAddToCartButtonProps) {
  // Translation
  const t = useTranslations("Cart");

  // State
  const [isAdding, setIsAdding] = useState(false);

  // Context
  const { addToCart, getProductQuantity, isReady } = useCartContext();

  // Variables
  const productQuantity = getProductQuantity(product.id);
  const isOutOfStock = product.stock <= 0;
  const isDisabled = disabled || isOutOfStock || isAdding || !isReady;

  async function handleAddToCart() {
    if (isDisabled) return;

    setIsAdding(true);

    try {
      const latestProduct = await fetchProduct(product.id);

      if (!latestProduct || latestProduct.stock <= 0) {
        throw new Error(CART_ERROR.OUT_OF_STOCK);
      }

      await addToCart({
        product: latestProduct,
        quantity,
      });
    } catch (error) {
      console.error("Failed to add product to cart:", error);

      const message =
        error instanceof Error && error.message === CART_ERROR.OUT_OF_STOCK
          ? t("outOfStock")
          : t("addToCartFailed");

      addToast(TOAST_STATE.Unsuccessful, message);

      onError?.(error);
    } finally {
      setIsAdding(false);
    }
  }

  if (variant === "full") {
    return (
      <Button
        type="button"
        variant="primary"
        size="default"
        disabled={isDisabled}
        aria-busy={isAdding || undefined}
        onClick={handleAddToCart}
        className={cn(
          "relative",
          isAdding && "disabled:bg-bg-primary disabled:text-text-inverse",
          className,
        )}
      >
        <CartIcon isAdding={isAdding} productQuantity={productQuantity} />

        <span className="min-w-0 truncate">
          {isAdding ? t("adding") : t("addToCart")}
        </span>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="primary"
      disabled={isDisabled}
      aria-busy={isAdding || undefined}
      onClick={handleAddToCart}
      aria-label={
        productQuantity > 0
          ? t("addToCartInCart", { count: productQuantity })
          : t("addToCart")
      }
      className={cn(
        "bg-bg-maroon-secondary relative size-10.5 rounded-full p-0",
        isAdding &&
          "disabled:bg-bg-maroon-secondary disabled:text-text-inverse",
        isPopular && "translate-y-[50%]",
        className,
      )}
    >
      <CartIcon isAdding={isAdding} productQuantity={productQuantity} />
    </Button>
  );
}
