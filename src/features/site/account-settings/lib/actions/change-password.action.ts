"use server";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import {
  getSessionToken,
  replaceSessionAccessToken,
} from "@/shared/lib/utils/session-token.util";

import { changePassword } from "../apis/change-password.api";
import { createChangePasswordSchema } from "../schemas/change-password.schema";
import {
  type ChangePasswordActionResult,
  type ChangePasswordFormValues,
} from "../types/change-password.types";
import {
  toChangePasswordError,
  toChangePasswordPayload,
} from "../utils/change-password.util";

const changePasswordActionSchema = createChangePasswordSchema({
  required: "Required",
  passwordMinLength: "Invalid password",
  passwordUppercase: "Invalid password",
  passwordLowercase: "Invalid password",
  passwordNumber: "Invalid password",
  passwordSpecial: "Invalid password",
  passwordSameAsOld: "Invalid password",
  passwordsDoNotMatch: "Invalid password",
});

export async function changePasswordAction(
  values: ChangePasswordFormValues,
): Promise<ChangePasswordActionResult> {
  const parsed = changePasswordActionSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, fields: [] };
  }

  const session = await getSessionToken();
  const accessToken = session?.accessToken;
  if (!accessToken) {
    return { success: false, code: 401, fields: [] };
  }

  try {
    const nextAccessToken = await changePassword(
      accessToken,
      toChangePasswordPayload(parsed.data),
    );
    if (nextAccessToken) {
      await replaceSessionAccessToken(session, nextAccessToken);
    }

    return { success: true };
  } catch (error) {
    if (error instanceof ApiError) {
      const failure = toChangePasswordError(error.code, error.fieldPaths);
      return {
        success: false,
        code: failure.code,
        fields: failure.fields,
      };
    }

    return { success: false, fields: [] };
  }
}
