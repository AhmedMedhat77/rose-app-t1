import { AuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  SESSION_SECRET,
} from "@/shared/lib/constants/session-token.constant";

import { loginMutation } from "./features/site/auth/server";

export const authOptions: AuthOptions = {
  cookies: {
    sessionToken: SESSION_COOKIE,
  },

  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE,
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  providers: [
    Credentials({
      credentials: {
        username: {},
        password: {},
      },

      authorize: async (credentials) => {
        if (!credentials?.username || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        const data = await loginMutation({
          username: credentials.username,
          password: credentials.password,
        });

        return {
          id: data.user.id,
          user: data.user,
          accessToken: data.token,
        };
      },
    }),
  ],

  callbacks: {
    jwt: ({ token, user, trigger, session }) => {
      if (user) {
        token.accessToken = user.accessToken;
        token.user = user.user;
        token.role = user.user.role;
      }

      if (
        trigger === "update" &&
        session &&
        typeof session.accessToken === "string"
      ) {
        token.accessToken = session.accessToken;
      }

      return token;
    },

    session: ({ token, session }) => {
      if (token.user) {
        session.user = {
          ...token.user,
          role: token.role ?? token.user.role,
        };
      }

      if (typeof token.accessToken === "string") {
        // No need to modify Session type
        Object.assign(session, {
          accessToken: token.accessToken,
        });
      }

      return session;
    },
  },

  secret: SESSION_SECRET,
};
