import type {
  TCategoryActionError,
  TCategoryActionErrorKey,
} from "../../types/categories.types";

export class ActionError extends Error {
  constructor(readonly actionError: TCategoryActionError) {
    super();
  }
}

export function getErrorMessage(
  error: unknown,
  fallback: string,
  translate: (key: TCategoryActionErrorKey) => string,
): string {
  if (error instanceof ActionError) {
    return translate(error.actionError.key);
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
