import type {
  TCategoryActionError,
  TCategoryActionErrorKey,
} from "../types/category-management.types";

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
  return fallback;
}
