"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";

import { useCartContext } from "@/features/site/cart/context/cart-provider";
import type { IGuestCartProduct } from "@/features/site/cart/types/cart.types";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { Button } from "@/shared/ui/button";
import { addToast } from "@/shared/ui/toast";
import type { IProductOverview } from "@/features/site/products/types/product";
import type { IErrorResponse } from "@/shared/lib/types/api";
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
  const { addToCart, getProductQuantity } = useCartContext();

  // Variables
  const productQuantity = getProductQuantity(product.id);
  const isOutOfStock = product.stock <= 0;
  const isDisabled = disabled || isOutOfStock || isAdding;

  async function handleAddToCart() {
    if (isDisabled) return;

    setIsAdding(true);

    try {
      const response = await fetch(
        `/api/products/${encodeURIComponent(product.id)}`,
        { cache: "no-store" },
      );

      if (!response.ok) {
        const error: IErrorResponse = await response.json();
        throw new Error(error.message);
      }

      const latestProduct: IProductOverview = await response.json();

      if (latestProduct.stock <= 0) {
        throw new Error("Product is out of stock");
      }

      await addToCart({
        product: latestProduct,
        quantity,
      });
    } catch (error) {
      console.error("Failed to add product to cart:", error);

      const message =
        error instanceof Error && error.message === "Product is out of stock"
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
        loading={isAdding}
        onClick={handleAddToCart}
        className={cn("relative max-w-full min-w-0", className)}
      >
        <span className="relative flex shrink-0 items-center justify-center">
          <ShoppingCart size={20} />

          {productQuantity > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold"
            >
              {productQuantity}
            </span>
          )}
        </span>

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
      loading={isAdding}
      onClick={handleAddToCart}
      aria-label={
        productQuantity > 0
          ? t("addToCartInCart", { count: productQuantity })
          : t("addToCart")
      }
      className={cn(
        "bg-bg-maroon-secondary relative size-10.5 rounded-full",
        isPopular && "translate-y-[50%]",
        className,
      )}
    >
      <span className="relative flex items-center justify-center">
        <ShoppingCart aria-hidden="true" size={20} />

        {productQuantity > 0 && (
          <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold">
            {productQuantity}
          </span>
        )}
      </span>
    </Button>
  );
}
