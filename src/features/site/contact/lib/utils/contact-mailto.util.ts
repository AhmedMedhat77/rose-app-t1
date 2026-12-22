import type { TContactFormValues } from "../types/contact.types";

// The app has no contact API yet, so the form hands the message to the
// visitor's email app, addressed to the team inbox.
export function buildContactMailto(
  to: string,
  { name, email, subject, message }: TContactFormValues,
) {
  const body = `${message}\n\n— ${name} <${email}>`;
  const query = new URLSearchParams({ subject, body }).toString();

  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${to}?${query.replace(/\+/g, "%20")}`;
}
