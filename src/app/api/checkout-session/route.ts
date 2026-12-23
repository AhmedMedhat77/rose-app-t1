import { NextRequest, NextResponse } from "next/server";

import { verifyCheckoutSession } from "@/features/site/checkout/lib/apis/payments.api";
import { verifyCheckoutSessionSchema } from "@/features/site/checkout/lib/schemas/order.schema";
import { ApiError } from "@/shared/lib/apis/fetch.api";

export async function GET(request: NextRequest) {
  const validation = verifyCheckoutSessionSchema.safeParse(
    request.nextUrl.searchParams.get("session_id"),
  );
  if (!validation.success) {
    return NextResponse.json(
      { status: false, code: 400, message: "session_id is required" },
      { status: 400 },
    );
  }

  try {
    const response = await verifyCheckoutSession(validation.data);
    return NextResponse.json(response, { status: response.code });
  } catch (error) {
    const code =
      error instanceof ApiError && error.code >= 400 ? error.code : 502;
    return NextResponse.json(
      { status: false, code, message: "Failed to verify payment" },
      { status: code },
    );
  }
}
