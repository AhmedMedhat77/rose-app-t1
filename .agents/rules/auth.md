---
description: NextAuth v4 — authOptions config, session types, route protection via proxy.ts
paths:
  - "src/auth.ts"
  - "src/proxy.ts"
  - "src/app/api/auth/**"
  - "src/features/auth/**"
  - "src/features/auth/types/next-auth.d.ts"
  - "src/providers/next-auth.provider.tsx"
---

# Authentication — NextAuth v4

This file uses the **v4** API: `authOptions`, `getServerSession`, `getToken`. Do not use v5 APIs (`auth()`, `handlers`, `export const { … } = NextAuth()`).

---

## Config (`src/auth.ts`)

NextAuth options live in `src/auth.ts` and are exported as `authOptions`.

```typescript
// src/auth.ts
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { loginMutation } from "@/features/site/auth/server";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const { user, token } = await loginMutation({
          username: credentials.email,
          password: credentials.password,
        });

        return { id: user.id, user, accessToken: token };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.user = user.user;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    session({ session, token }) {
      session.user = token.user;
      return session;
    },
  },
};
```

---

## Route Handler for NextAuth

```typescript
// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";

import { authOptions } from "@/auth";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
```

---

## Type Augmentation

Augment `User` from `authorize`, `Session`, and `JWT`. Keep the backend access token on `User` and the server-only `JWT`. The public session includes the user profile.

```typescript
// src/features/site/auth/types/next-auth.d.ts
import type { IUser } from "./auth.types";

declare module "next-auth" {
  interface User {
    user: IUser;
    accessToken: string;
  }

  interface Session {
    user: IUser;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user: IUser;
    accessToken: string;
  }
}
```

---

## Getting Session

Use `getServerSession(authOptions)` for user information. Use the server-only `getSessionToken()` helper when a Server Action needs the backend access token. An endpoint function can call `apiFetch` with `auth: true` to read it automatically. The password-change action rotates the encrypted HTTP-only cookie when the backend returns a replacement token. Browser calls to update the session never supply a backend token.

```typescript
// Server Components / Route Handlers / Server Actions
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { redirect } from "@/i18n/navigation";

export default async function ProtectedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const session = await getServerSession(authOptions);
  if (!session) redirect({ href: "/auth/login", locale });

  return <div>Hello, {session.user.name}</div>;
}
```

```typescript
// Client Components
"use client";

import { useSession } from "next-auth/react";

export function UserMenu() {
  // Hooks
  const { data: session, status } = useSession();

  if (status === "loading") return <UserMenuSkeleton />;
  if (!session) return null;

  return <div>{session.user.name}</div>;
}
```

`useSession` needs a `<SessionProvider>` above it. This app wraps that once in `src/providers/next-auth.provider.tsx` and renders it from `src/app/[locale]/layout.tsx`.

```typescript
// src/providers/next-auth.provider.tsx
"use client";

import { SessionProvider } from "next-auth/react";

export default function NextAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SessionProvider>{children}</SessionProvider>;
}
```

---

## Proxy — Auth + i18n Combined

`middleware.ts` is `proxy.ts` in Next 16. Check the JWT with `getToken`, then hand off to the next-intl middleware.

```typescript
// src/proxy.ts
import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

const protectedRoutes = ["/dashboard", "/profile", "/checkout"];

// Matches protected paths with or without a locale prefix
const protectedPathRegex = new RegExp(
  `^(/(${routing.locales.join("|")}))?(${protectedRoutes.join("|")})(/.*)?$`,
);

export async function proxy(req: NextRequest): Promise<NextResponse> {
  const isProtected = protectedPathRegex.test(req.nextUrl.pathname);

  if (isProtected) {
    const token = await getToken({ req });

    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
```

If you have auth only and no i18n, this is enough: `export { default } from "next-auth/middleware";`.

---

## Rules Summary

- ✅ Auth options live in `src/auth.ts` as `authOptions`
- ✅ Augment `User`, `Session`, and `JWT` types in `src/features/site/auth/types/next-auth.d.ts`
- ✅ Protect routes in `src/proxy.ts` — not inside pages
- ✅ Use `getServerSession(authOptions)` on the server
- ✅ Use `useSession()` in Client Components, under `NextAuthProvider` from `src/providers/next-auth.provider.tsx`
- ✅ Use `redirect` from `@/i18n/navigation` with an explicit `locale`
- ❌ Never use v5 APIs (`auth()`, `handlers`) with next-auth v4
- ❌ Keep backend tokens out of public sessions and Server Action results
