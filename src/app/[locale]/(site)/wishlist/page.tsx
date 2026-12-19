import { Suspense } from "react";

import WishlistSide from "@/features/site/wishlist/components/wishlist-side";
import { getWishlist } from "@/features/site/wishlist/lib/apis/get-wishlist.api";
import { WishlistItem } from "@/features/site/wishlist/lib/types/wishlist.types";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("wishlist", "/wishlist", {
  index: false,
});

async function WishlistContent() {
  const session = await getSessionToken();

  let initialItems: WishlistItem[] | undefined;
  if (session?.accessToken) {
    initialItems = await getWishlist(session.accessToken);
  }

  return <WishlistSide initialItems={initialItems} />;
}

export default function WishlistPage() {
  return (
    <section className="mx-auto flex w-full flex-col gap-12.5 px-20 py-30">
      <Suspense fallback={null}>
        <WishlistContent />
      </Suspense>
    </section>
  );
}
