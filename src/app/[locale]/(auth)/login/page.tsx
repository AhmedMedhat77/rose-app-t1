import type { Metadata } from "next";

import LoginScreen from "@/features/site/auth/screens/login.screen";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "login",
    path: "/login",
    noIndex: true,
  });
}

export default LoginScreen;
