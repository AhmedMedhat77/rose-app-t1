import { NextRequest, NextResponse } from "next/server";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";
import {
  ICreateCheckoutSessionPayload,
  ICreateCheckoutSessionResponse,
} from "@/features/payment/types/type";

export async function POST(request: NextRequest) {
  try {
    const body: ICreateCheckoutSessionPayload = await request.json();

    const response = await apiFetch<ICreateCheckoutSessionResponse>(
      "/payments/checkout-session",
      {
        method: "POST",
        auth: true,
        body,
      },
    );

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      const status =
        typeof error.code === "number" && error.code >= 400 && error.code <= 599
          ? error.code
          : 500;

      return NextResponse.json(
        {
          status: false,
          code: error.code,
          message: error.message,
        },
        { status },
      );
    }

    return NextResponse.json(
      {
        status: false,
        message: "Failed to create Stripe checkout session",
      },
      { status: 500 },
    );
  }
}
