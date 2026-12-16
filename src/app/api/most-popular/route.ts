import { NextRequest, NextResponse } from "next/server";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getProducts } from "@/shared/lib/apis/products.api";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const occasionId = searchParams.get("occasionId") ?? "";

  const query = {
    sortBy: "mostPopular",
    occasionId,
    limit: 12,
  };

  try {
    const { payload } = await getProducts(query, {
      next: { revalidate: 300 },
    });
    return NextResponse.json(payload.data);
  } catch (error) {
    if (error instanceof ApiError && error.code >= 400) {
      return NextResponse.json(
        { message: "Failed to fetch products" },
        { status: error.code },
      );
    }

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
