import "server-only";

import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { encode, getToken, type JWT } from "next-auth/jwt";

import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  SESSION_SECRET,
} from "@/shared/lib/constants/session-token.constant";

export async function getSessionToken() {
  const store = await cookies();
  return getToken({
    req: new NextRequest("http://localhost", {
      headers: { cookie: store.toString() },
    }),
    cookieName: SESSION_COOKIE.name,
    secret: SESSION_SECRET,
  });
}

export async function replaceSessionAccessToken(
  session: JWT,
  accessToken: string,
) {
  if (!SESSION_SECRET) throw new Error("Session secret is not configured");

  const value = await encode({
    token: { ...session, accessToken },
    secret: SESSION_SECRET,
    maxAge: SESSION_MAX_AGE,
  });
  const store = await cookies();
  const { name, options } = SESSION_COOKIE;
  // Match NextAuth v4's cookie chunk size and naming.
  const chunkSize = 3933;
  const chunkCount = Math.ceil(value.length / chunkSize);
  const nextCookies = new Map(
    Array.from({ length: chunkCount }, (_, index) => [
      chunkCount === 1 ? name : `${name}.${index}`,
      value.slice(index * chunkSize, (index + 1) * chunkSize),
    ]),
  );

  for (const cookie of store.getAll()) {
    if (
      (cookie.name === name || cookie.name.startsWith(`${name}.`)) &&
      !nextCookies.has(cookie.name)
    ) {
      store.set(cookie.name, "", { ...options, maxAge: 0 });
    }
  }
  for (const [cookieName, chunk] of nextCookies) {
    store.set(cookieName, chunk, { ...options, maxAge: SESSION_MAX_AGE });
  }
}
