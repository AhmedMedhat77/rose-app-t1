import "server-only";
import { NextRequest, NextResponse } from "next/server";

import { getCategories } from "@/features/site/products/lib/apis/categories.api";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getOccasions } from "@/shared/lib/apis/occasions.api";

const FILTER_LOADERS = {
  categories: getCategories,
  occasions: getOccasions,
} as const;

const fail = (message: string, status: number) =>
  NextResponse.json({ status: false, message }, { status });

const toPositiveInt = (value: string | null) => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? n : null;
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string }> },
) {
  const { type } = await params;

  if (!Object.hasOwn(FILTER_LOADERS, type)) {
    return fail("Invalid filter type", 404);
  }

  const { searchParams } = request.nextUrl;
  const page = toPositiveInt(searchParams.get("page"));
  const limit = toPositiveInt(searchParams.get("limit"));

  if (!page || !limit) return fail("Invalid pagination parameters", 400);

  const loadFilters = FILTER_LOADERS[type as keyof typeof FILTER_LOADERS];

  try {
    const result = await loadFilters({ page, limit }, request.signal);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    if (error instanceof ApiError) {
      return fail(error.message, error.code >= 400 ? error.code : 502);
    }
    console.error("[filters] upstream fetch failed:", error);
    return fail("Unable to reach the backend API", 502);
  }
}
