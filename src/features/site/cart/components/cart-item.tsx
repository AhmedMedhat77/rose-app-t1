"use client";

import { useTranslations } from "next-intl";

import type { ICartViewItem } from "@/shared/lib/types/cart.types";
import QuantityStepper from "./quantity-stepper";
import { ProductRow } from "@/shared/components/product-row";

interface ICartItemProps {
  item: ICartViewItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  isUpdating?: boolean;
  isRemoving?: boolean;
}

export default function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  isUpdating = false,
  isRemoving = false,
}: ICartItemProps) {
  const t = useTranslations("Cart");

  const isOutOfStock = item.stock === 0;

  return (
    <ProductRow className="flex-col gap-4 sm:flex-row sm:items-stretch">
      <div className="flex min-w-0 flex-1 flex-wrap items-stretch gap-4">
        <ProductRow.Image
          className="h-33.75 w-33.75"
          width={135}
          height={135}
          src={item.cover}
          alt={item.title}
          dimmed={isOutOfStock}
        />

        <div className="flex min-w-0 flex-col gap-1 text-wrap sm:gap-2.5">
          <ProductRow.Title>{item.title}</ProductRow.Title>

          <ProductRow.Rating
            rating={Number(item.rating.toFixed(2))}
            ratings={item.ratings}
          />

          {isOutOfStock && <ProductRow.StockStatus inStock={false} />}

          {/* Price sits at the bottom of the info column */}
          <div className="mt-auto pt-1 sm:pt-2">
            <ProductRow.Price
              price={item.price}
              discountType={item.discountType}
              discountValue={item.discountValue}
              quantity={item.quantity}
            />
          </div>
        </div>
      </div>

      {/* Actions — horizontal row on mobile, right-aligned column on desktop */}
      <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:justify-between">
        {/* Mobile: Icon only — pinned to the right of the action row */}
        <div className="order-last sm:hidden">
          <ProductRow.RemoveButton
            label={t("remove")}
            iconOnly
            onClick={onRemove}
            disabled={isRemoving}
            className="size-10 shrink-0"
          />
        </div>

        {/* Desktop: Icon + Text — top of the right-aligned column */}
        <div className="hidden sm:order-first sm:block">
          <ProductRow.RemoveButton
            label={t("remove")}
            onClick={onRemove}
            disabled={isRemoving}
            className="dark:bg-bg-secondary-faint dark:text-text-plain dark:hover:bg-bg-secondary-fade"
          />
        </div>

        {/* Quantity stepper (replaces the wishlist action button) */}
        <div className="min-w-0 flex-1 sm:order-last sm:w-auto sm:flex-none">
          <QuantityStepper
            value={item.quantity}
            max={item.stock}
            disabled={isUpdating || isOutOfStock}
            onChange={onUpdateQuantity}
          />
        </div>
      </div>
    </ProductRow>
  );
}
