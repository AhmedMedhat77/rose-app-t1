import { NextResponse } from "next/server";
import type { IAddressesPayload } from "@/features/site/addresses/lib/types/addresses.types";
import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";

// helper function
function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        status: false,
        code: error.code,
        message: error.message,
      },
      { status: error.code ?? 500 },
    );
  }

  return NextResponse.json(
    {
      status: false,
      code: 500,
      message: "Internal server error",
    },
    { status: 500 },
  );
}

// GET addresses function
export async function GET() {
  try {
    const response = await apiFetch<IAddressesPayload>("/addresses", {
      method: "GET",
      auth: true,
    });

    return NextResponse.json(response);
  } catch (error) {
    return handleApiError(error);
  }
}
