import { NextResponse } from "next/server";

import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { getWishlist } from "@/features/site/wishlist/lib/apis/get-wishlist.api";

export async function GET() {
  const session = await getSessionToken();
  if (!session?.accessToken) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    return NextResponse.json(await getWishlist(session.accessToken));
  } catch {
    return NextResponse.json(
      { message: "Failed to load wishlist" },
      { status: 502 },
    );
  }
}
