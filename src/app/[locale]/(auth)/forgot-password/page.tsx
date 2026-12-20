import type { Metadata } from "next";

import ForgotPassword from "@/features/site/auth/screens/forgot-password";
import { getLocalizedPageMetadata } from "@/shared/lib/utils/metadata.util";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    pageKey: "forgotPassword",
    path: "/forgot-password",
    noIndex: true,
  });
}

export default ForgotPassword;
