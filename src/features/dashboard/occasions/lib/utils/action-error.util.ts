import type {
  TOccasionActionError,
  TOccasionActionErrorKey,
} from "../types/occasion-management.types";

export class ActionError extends Error {
  constructor(readonly actionError: TOccasionActionError) {
    super();
  }
}

export function getErrorMessage(
  error: unknown,
  fallback: string,
  translate: (key: TOccasionActionErrorKey) => string,
): string {
  if (error instanceof ActionError) {
    return translate(error.actionError.key);
  }
  return fallback;
}
