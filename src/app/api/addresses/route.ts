import { NextResponse } from "next/server";
import { getAddresses } from "@/features/site/addresses/lib/apis/addresses.api";
import { ApiError } from "@/shared/lib/apis/fetch.api";

function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    const status = error.code >= 400 ? error.code : 502;
    return NextResponse.json(
      {
        status: false,
        code: status,
        message: error.message,
      },
      { status },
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

export async function GET() {
  try {
    const response = await getAddresses();

    return NextResponse.json(response);
  } catch (error) {
    return handleApiError(error);
  }
}
