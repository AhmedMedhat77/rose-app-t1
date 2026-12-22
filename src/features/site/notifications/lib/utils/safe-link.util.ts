export type SafeLink = { href: string; internal: boolean };

export function getSafeLink(link?: string | null): SafeLink | null {
  if (!link) return null;
  if (/^\/(?![/\\])/.test(link)) return { href: link, internal: true };

  try {
    const url = new URL(link);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return { href: url.href, internal: false };
    }
  } catch {}

  return null;
}
