import type { TProductActionErrorKey } from "../types/product.types";

export class ActionError extends Error {
  constructor(
    readonly actionError: {
      key: TProductActionErrorKey;
      fieldPaths?: string[];
    },
  ) {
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
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
