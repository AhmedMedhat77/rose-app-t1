import "server-only";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import type { TAddressActionResult } from "../types/addresses.types";

export async function runAddressAction({
  mutate,
  successMessage,
  failureMessage,
}: {
  mutate: (accessToken: string) => Promise<unknown>;
  successMessage: string;
  failureMessage: string;
}): Promise<TAddressActionResult> {
  const session = await getSessionToken();
  const accessToken = session?.accessToken;

  if (!accessToken) {
    return { success: false, message: "Unauthorized", code: 401 };
  }

  try {
    await mutate(accessToken);
    return { success: true, message: successMessage };
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, message: error.message, code: error.code };
    }

    return { success: false, message: failureMessage };
  }
}
