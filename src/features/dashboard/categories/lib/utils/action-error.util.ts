export class ActionError extends Error {}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ActionError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
