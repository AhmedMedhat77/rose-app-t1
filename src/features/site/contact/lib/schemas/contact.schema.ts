import { z } from "zod";

export const CONTACT_MESSAGE_MAX = 1000;

export function createContactSchema(messages: {
  nameRequired: string;
  emailInvalid: string;
  subjectRequired: string;
  messageRequired: string;
  messageTooLong: string;
}) {
  return z.object({
    name: z.string().trim().min(2, messages.nameRequired),
    email: z.email(messages.emailInvalid),
    subject: z.string().trim().min(3, messages.subjectRequired),
    message: z
      .string()
      .trim()
      .min(10, messages.messageRequired)
      .max(CONTACT_MESSAGE_MAX, messages.messageTooLong),
  });
}
