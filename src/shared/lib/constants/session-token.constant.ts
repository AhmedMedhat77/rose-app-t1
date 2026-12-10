import "server-only";

const secure =
  process.env.NEXTAUTH_URL?.startsWith("https://") ??
  Boolean(process.env.VERCEL || process.env.AUTH_TRUST_HOST);

export const SESSION_SECRET =
  process.env.NEXT_AUTH_SECRET ??
  process.env.NEXTAUTH_SECRET ??
  process.env.AUTH_SECRET;
export const SESSION_MAX_AGE = 30 * 24 * 60 * 60;
export const SESSION_COOKIE = {
  name: `${secure ? "__Secure-" : ""}next-auth.session-token`,
  options: { httpOnly: true, sameSite: "lax", path: "/", secure },
} as const;
