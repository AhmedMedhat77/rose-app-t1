import type { Metadata } from "next";

import RegisterScreen from "@/features/site/auth/screens/register.screen";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "register",
    path: "/register",
    noIndex: true,
  });
}

export default RegisterScreen;
