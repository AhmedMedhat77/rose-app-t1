// "use client";

// import { useMutation } from "@tanstack/react-query";
// import { sendEmailVerificationAction } from "../actions/send-email-verification.action";
// import type { TSendEmailVerificationValues } from "../lib/types/register.types";

// export function useSendEmailVerification() {
//   return useMutation({
//     mutationFn: async (values: TSendEmailVerificationValues) => {
//       const result = await sendEmailVerificationAction(values);
//       if (!result.success) {
//         throw new Error(result.message);
//       }
//       return result;
//     },
//   });
// }

// use-send-email-verification.ts
"use client";

import { useMutation } from "@tanstack/react-query";

import { sendEmailVerificationAction } from "@/features/site/auth/actions/send-email-verification.action";
import type { TSendEmailVerificationValues } from "@/features/site/auth/lib/types";

import { markOtpSent } from "../lib/utils/otp-cooldown.util";

export function useSendEmailVerification() {
  return useMutation({
    mutationFn: async (values: TSendEmailVerificationValues) => {
      const result = await sendEmailVerificationAction(values);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: (_result, values) => markOtpSent(values.email),
  });
}
