"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { ProductRow } from "@/shared/components/product-row";
import { Button } from "@/shared/ui/button";
import { WishlistViewItem } from "../lib/types/wishlist.types";
import { FILTER_KEYS } from "@/features/site/products/lib/constants/filters.constant";
import AddToCartButton from "@/shared/components/add-to-cart-button";
import { mapToGuestCartProduct } from "@/features/site/cart/lib/utils/cart-mapper.util";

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
    <ProductRow className="px-0">
      <ProductRow.Image src={item.cover} alt={item.title} dimmed={!inStock} />

      <ProductRow.Content>
        <ProductRow.Header>
          <ProductRow.Info>
            <ProductRow.StockStatus inStock={inStock} />
            <ProductRow.Title className="text-xl text-zinc-800 dark:text-zinc-100">
              {item.title}
            </ProductRow.Title>
            <ProductRow.Rating
              rating={Number(item.rating.toFixed(1))}
              ratings={item.ratings}
              variant="badge"
            />
          </ProductRow.Info>

          <ProductRow.RemoveButton
            iconOnly
            className="h-12 w-13 bg-red-50 text-red-500 hover:bg-red-100"
            label={t("remove")}
            onClick={onRemove}
          />
        </ProductRow.Header>

        <ProductRow.Footer>
          <ProductRow.Price
            price={item.price}
            discountType={item.discountType}
            discountValue={item.discountValue}
            showOriginal
          />

          {inStock ? (
            <AddToCartButton product={cartProduct} variant="full" />
          ) : (
            <Button
              variant="secondary"
              nativeButton={false}
              render={
                <Link
                  href={{
                    pathname: "/products",
                    query: { [FILTER_KEYS.CATEGORY]: item.categoryName },
                  }}
                />
              }
            >
              {t("exploreSimilar")}
            </Button>
          )}
        </ProductRow.Footer>
      </ProductRow.Content>
    </ProductRow>
  );
}
