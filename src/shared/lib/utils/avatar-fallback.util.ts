const DEFAULT_AVATAR_FALLBACK_CLASS = "bg-bg-primary-fade text-text-primary";

const AVATAR_FALLBACK_CLASSES = [
  DEFAULT_AVATAR_FALLBACK_CLASS,
  "bg-bg-info-faint text-text-primary",
  "bg-bg-success-faint text-text-primary",
  "bg-bg-warning-faint text-text-primary",
  "bg-bg-danger-faint text-text-primary",
  "bg-bg-muted text-text-default",
  "bg-overview-category/20 text-text-primary",
  "bg-overview-rank-gold/25 text-text-primary",
  "bg-overview-rank-bronze/25 text-text-primary",
] as const;

export function getAvatarFallbackClass(userIdentity?: string | null): string {
  const identity = userIdentity?.trim().toLowerCase();
  if (!identity) return DEFAULT_AVATAR_FALLBACK_CLASS;

  let hash = 0x811c9dc5;
  for (let index = 0; index < identity.length; index += 1) {
    hash = Math.imul(hash ^ identity.charCodeAt(index), 0x01000193);
  }

  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  hash ^= hash >>> 16;

  const colorIndex = (hash >>> 0) % AVATAR_FALLBACK_CLASSES.length;

  return AVATAR_FALLBACK_CLASSES[colorIndex];
}
