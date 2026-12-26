"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { ProductRow } from "@/shared/components/product-row";
import { Button } from "@/shared/ui/button";
import { WishlistViewItem } from "../lib/types/wishlist.types";
import { FILTER_KEYS } from "@/shared/lib/constants/product-filters.constant";
import AddToCartButton from "@/shared/components/add-to-cart-button";
import { mapToGuestCartProduct } from "@/shared/lib/utils/cart-mapper.util";

// types
type WishlistRowProps = {
  item: WishlistViewItem;
  onRemove: () => void;
};

export default function WishlistItem({ item, onRemove }: WishlistRowProps) {
  // Translation
  const t = useTranslations("Wishlist");

  // Variables
  const inStock = item.stock > 0;

  const cartProduct = mapToGuestCartProduct({
    id: item.productId,
    title: item.title,
    cover: item.cover,
    stock: item.stock,
    rating: item.rating,
    ratings: item.ratings,
    price: item.price,
    discountType: item.discountType,
    discountValue: item.discountValue,
  });

  return (
    <ProductRow className="flex-col gap-4 px-0 md:flex-row md:items-stretch">
      <div className="flex min-w-0 flex-1 flex-wrap items-stretch gap-4">
        <ProductRow.Image
          className="h-33.75 w-33.75"
          width={135}
          height={135}
          src={item.cover}
          alt={item.title}
          dimmed={!inStock}
        />

        <div className="flex min-w-0 flex-col gap-1 md:gap-2.5">
          <ProductRow.StockStatus inStock={inStock} />

          <ProductRow.Title className="text-xl text-zinc-800 md:line-clamp-1 dark:text-zinc-100">
            {item.title}
          </ProductRow.Title>

          <ProductRow.Rating
            rating={Number(item.rating.toFixed(1))}
            ratings={item.ratings}
            variant="badge"
          />

          {/* Price sits at the bottom of the info column */}
          <div className="mt-auto pt-1 md:pt-2">
            <ProductRow.Price
              price={item.price}
              discountType={item.discountType}
              discountValue={item.discountValue}
              showOriginal
            />
          </div>
        </div>
      </div>

      {/* Actions — horizontal row on mobile, right-aligned column on desktop */}
      <div className="flex items-center gap-4 md:flex-col md:items-end md:justify-between">
        {/* Primary action — flex-grow + full-width on mobile */}
        <div className="min-w-0 flex-1 md:w-auto md:flex-none">
          {inStock ? (
            <AddToCartButton
              product={cartProduct}
              variant="full"
              className="h-auto min-h-11 max-w-55 rounded-xl px-6 py-3.5"
            />
          ) : (
            <Button
              variant="secondary"
              nativeButton={false}
              render={
                <Link
                  href={{
                    pathname: "/products",
                    query: { [FILTER_KEYS.CATEGORY]: item.categoryId },
                  }}
                />
              }
              className="h-auto min-h-11 max-w-55 rounded-xl px-6 py-3.5"
            >
              {t("exploreSimilar")}
            </Button>
          )}
        </div>

        {/* Delete — end of action row on mobile; top-right on desktop */}
        <ProductRow.RemoveButton
          iconOnly
          className="bg-bg-danger-fade text-text-danger hover:bg-bg-danger-faint dark:bg-bg-secondary-faint dark:text-text-plain dark:hover:bg-bg-secondary-fade h-12 w-13 shrink-0 px-4 py-3.5 md:order-first md:h-12 md:w-13"
          label={t("remove")}
          onClick={onRemove}
        />
      </div>
    </ProductRow>
  );
}
