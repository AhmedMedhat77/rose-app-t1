export const paymentVerificationQueryKey = (sessionId: string) =>
  ["checkout", "verification", sessionId] as const;
