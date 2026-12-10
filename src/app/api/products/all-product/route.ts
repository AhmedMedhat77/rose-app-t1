import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getProducts } from "@/shared/lib/apis/products.api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const query = Object.fromEntries(request.nextUrl.searchParams);
    const result = await getProducts(query, { next: { revalidate: 300 } });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof ApiError && error.code >= 400) {
      return NextResponse.json(
        {
          status: false,
          message: "Failed to fetch products",
        },
        { status: error.code },
      );
    }

    console.error("Products API Error:", error);

    return NextResponse.json(
      {
        status: false,
        message: "Internal Server Error",
      },
      { status: 500 },
    );
  }
}
