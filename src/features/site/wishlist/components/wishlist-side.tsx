"use client";

import { FolderHeart } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/shared/ui/button";
import { ProductCollection } from "@/shared/components/product-collection";

import { useClearWishlist } from "../hooks/use-clear-wishlist";
import { useGuestWishlistProducts } from "../hooks/use-guest-wishlist-products";
import { useRemoveWishlistItem } from "../hooks/use-remove-wishlist-item";
import { useWishlist } from "../hooks/use-wishlist";
import ClearWishlistDialog from "./clear-wishlist-dialog";
import WishlistRow from "./wishlist-item";
import {
  mapGuestWishlistProducts,
  mapWishlistItems,
} from "../lib/utils/wishlist-mapper.util";
import {
  clearGuestWishlist,
  removeGuestWishlistItems,
} from "../lib/utils/guest-wishlist-storage.util";
import { WishlistItem, WishlistViewItem } from "../lib/types/wishlist.types";

type WishlistSideProps = {
  initialItems?: WishlistItem[];
};

export default function WishlistSide({ initialItems }: WishlistSideProps) {
  // Translation
  const t = useTranslations("Wishlist");
  const tError = useTranslations("RouteError");

  // State
  const { status } = useSession();
  const isGuest = status === "unauthenticated";
  const user = useWishlist(initialItems);
  const guest = useGuestWishlistProducts(isGuest);
  const removeItem = useRemoveWishlistItem();
  const clearWishlist = useClearWishlist();
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);

  // Variables
  const items = isGuest
    ? mapGuestWishlistProducts(guest.products)
    : mapWishlistItems(user.items);
  const isLoading = isGuest ? guest.isLoading : user.isLoading;
  const isError = isGuest ? guest.isError : user.isError;

  // Handlers
  const handleRemove = (item: WishlistViewItem) => {
    if (isGuest) removeGuestWishlistItems([item.productId]);
    else removeItem.mutate(item.id);
  };

  const handleConfirmClear = () => {
    if (isGuest) clearGuestWishlist();
    else clearWishlist.mutate();
    setIsClearDialogOpen(false);
  };

  if (isLoading) return <p>{t("loading")}</p>;

  if (isError) {
    return (
      <div className="flex flex-col items-start gap-2">
        <p role="alert" className="text-text-danger">
          {t("error")}
        </p>
        <Button
          variant="outline"
          onClick={() => void (isGuest ? guest.refetch() : user.refetch())}
        >
          {tError("retry")}
        </Button>
      </div>
    );
  }

  return (
    <ProductCollection>
      <ProductCollection.Header className="flex-wrap">
        <ProductCollection.Heading>
          <ProductCollection.Title className="flex items-center gap-2 text-3xl sm:gap-2.5 sm:text-4xl lg:text-5xl">
            <FolderHeart
              aria-hidden="true"
              className="size-8 shrink-0 sm:size-10 lg:size-15"
            />
            {t("title")}
          </ProductCollection.Title>
          <ProductCollection.Count>
            {t("count", { count: items.length })}
          </ProductCollection.Count>
        </ProductCollection.Heading>

        <ProductCollection.ClearButton
          variant="destructive"
          className="dark:bg-bg-secondary dark:text-text-plain dark:hover:bg-bg-danger-faint ms-auto"
          label={t("clear")}
          pendingLabel={t("clearing")}
          isPending={clearWishlist.isPending}
          disabled={items.length === 0}
          onClick={() => setIsClearDialogOpen(true)}
        />
      </ProductCollection.Header>

      <ProductCollection.Body>
        {items.length === 0 ? (
          <ProductCollection.Empty>{t("empty")}</ProductCollection.Empty>
        ) : (
          <ProductCollection.List>
            {items.map((item) => (
              <WishlistRow
                key={item.id}
                item={item}
                onRemove={() => handleRemove(item)}
              />
            ))}
          </ProductCollection.List>
        )}
      </ProductCollection.Body>

      <ProductCollection.ContinueShopping href="/products">
        {t("continueShopping")}
      </ProductCollection.ContinueShopping>

      <ClearWishlistDialog
        open={isClearDialogOpen}
        onOpenChange={setIsClearDialogOpen}
        onConfirm={handleConfirmClear}
      />
    </ProductCollection>
  );
}
