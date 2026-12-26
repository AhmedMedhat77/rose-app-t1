import type {
  TProductActionError,
  TProductActionErrorKey,
} from "../types/product-form.types";

export class ActionError extends Error {
  constructor(readonly actionError: TProductActionError) {
    super(actionError.key);
  }
}

export function getErrorMessage(
  error: unknown,
  fallback: string,
  translate: (key: TProductActionErrorKey) => string,
): string {
  if (error instanceof ActionError) {
    return translate(error.actionError.key);
  }

  return fallback;
}
