/** Carries the error key returned by a dashboard Server Action. */
export class ActionError extends Error {
  constructor(readonly actionError: { key: string }) {
    super();
  }
}

export function getErrorMessage(
  error: unknown,
  fallback: string,
  translate: (key: string) => string,
): string {
  if (error instanceof ActionError) {
    return translate(error.actionError.key);
  }
  return fallback;
}
