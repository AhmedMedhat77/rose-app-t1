import { NextRequest, NextResponse } from "next/server";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getProducts } from "@/shared/lib/apis/products.api";
const DEFAULT_LIMIT = 6;
const MAX_LIMIT = 20;
const MAX_SEARCH_LENGTH = 200;

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = (searchParams.get("search") ?? "")
    .trim()
    .slice(0, MAX_SEARCH_LENGTH);
  const categoryId = searchParams.get("categoryId")?.trim();
  const requestedLimit = Number(searchParams.get("limit") ?? DEFAULT_LIMIT);
  const limit = Number.isInteger(requestedLimit)
    ? Math.min(Math.max(requestedLimit, 1), MAX_LIMIT)
    : DEFAULT_LIMIT;

  const query = {
    limit,
    search: search || undefined,
    categoryId: categoryId || undefined,
  };

  try {
    const result = await getProducts(query, { cache: "no-store" });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof ApiError && error.code >= 400) {
      return NextResponse.json(
        { message: "Failed to fetch products" },
        { status: error.code },
      );
    }
    return NextResponse.json(
      { message: "Products service is unreachable" },
      { status: 502 },
    );
  }
}
