import { NextRequest, NextResponse } from "next/server";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";
import {
  ICreateOrderPayload,
  ICreateOrderResponse,
} from "@/features/orders/types/type";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ICreateOrderPayload;

    const response = await apiFetch<ICreateOrderResponse>("/orders", {
      method: "POST",
      auth: true,
      body,
      cache: "no-store",
    });

    return NextResponse.json(response, {
      status: response.code,
    });
  } catch (error) {
    console.error("Create order error:", error);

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
