import "server-only";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import type { IApiResponse } from "@/shared/lib/types/api";

const BASE_URL = `${process.env.API_URL}/notifications`;

export async function notificationsRequest<T = unknown>(
  path = "",
  init: RequestInit = {},
): Promise<{ status: number; body: IApiResponse<T> }> {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : {}),
    },
    cache: "no-store",
  });

  const body = (await response.json().catch(() => ({
    status: false,
    message: "Invalid server response",
  }))) as IApiResponse<T>;

  return { status: response.status, body };
}
