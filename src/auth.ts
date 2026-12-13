import { AuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  SESSION_SECRET,
} from "@/shared/lib/constants/session-token.constant";
import { loginMutation } from "./features/site/auth/server";

export const authOptions: AuthOptions = {
  cookies: { sessionToken: SESSION_COOKIE },
  session: { strategy: "jwt", maxAge: SESSION_MAX_AGE },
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
          throw new Error("invalid credentials");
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
    jwt: ({ token, user }) => {
      if (user) {
        token.accessToken = user.accessToken;
        token.user = user.user;
      }

      return token;
    },
    session: ({ token, session }) => {
      session.user = token.user;
      return session;
    },
  },
  secret: SESSION_SECRET,
};
