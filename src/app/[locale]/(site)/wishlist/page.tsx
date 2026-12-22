import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import WishlistSide from "@/features/site/wishlist/components/wishlist-side";
import { getWishlist } from "@/features/site/wishlist/lib/apis/wishlist.api";
import { WishlistItem } from "@/features/site/wishlist/lib/types/wishlist.types";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("wishlist", "/wishlist", {
  index: false,
});

async function WishlistContent() {
  const session = await getSessionToken();

  let initialItems: WishlistItem[] | undefined;
  if (session?.accessToken) {
    initialItems = await getWishlist(session.accessToken);
    initialItems = await getWishlist(session.accessToken);
  }

  return <WishlistSide initialItems={initialItems} />;
}

export default async function WishlistPage() {
  const t = await getTranslations("Wishlist");

  return (
    <section className="mx-auto flex w-full flex-col gap-12.5 px-4 py-8 lg:px-20 lg:py-30">
      <h1 className="sr-only">{t("title")}</h1>
      <Suspense fallback={null}>
        <WishlistContent />
      </Suspense>
    </section>
  );
}
