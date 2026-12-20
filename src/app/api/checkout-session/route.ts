import { NextRequest, NextResponse } from "next/server";
import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";
import { ICreateCheckoutSessionPayload } from "@/features/payment/types/type";
import {
  ICheckoutSessionResponse,
  IVerifyCheckoutSessionResponse,
} from "@/features/site/checkout/lib/types/checkout.types";

// POST: Create a new checkout session
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ICreateCheckoutSessionPayload;

    const response = await apiFetch<ICheckoutSessionResponse>(
      "/payments/checkout-session",
      {
        method: "POST",
        auth: true,
        body,
        cache: "no-store",
      },
    );

    return NextResponse.json(response, {
      status: response.code,
    });
  } catch (error) {
    console.error("Create checkout session error:", error);

    if (error instanceof ApiError) {
      return NextResponse.json(
        {
          status: false,
          code: error.code,
          message: error.message,
        },
        {
          status: error.code ?? 500,
        },
      );
    }

    return NextResponse.json(
      {
        status: false,
        code: 500,
        message: "Something went wrong",
      },
      { status: 500 },
    );
  }
}

// GET: Verify checkout session after Stripe redirect
export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get("session_id");

    if (!sessionId) {
      return NextResponse.json(
        {
          status: false,
          code: 400,
          message: "session_id is required",
        },
        { status: 400 },
      );
    }

    const response = await apiFetch<IVerifyCheckoutSessionResponse>(
      "/payments/checkout-session",
      {
        method: "GET",
        query: {
          session_id: sessionId,
        },
        cache: "no-store",
      },
    );

    return NextResponse.json(response, {
      status: response.code,
    });
  } catch (error) {
    console.error("Verify checkout session error:", error);

    if (error instanceof ApiError) {
      return NextResponse.json(
        {
          status: false,
          code: error.code,
          message: error.message,
        },
        {
          status: error.code ?? 500,
        },
      );
    }

    return NextResponse.json(
      {
        status: false,
        code: 500,
        message: "Something went wrong",
      },
      { status: 500 },
    );
  }
}
