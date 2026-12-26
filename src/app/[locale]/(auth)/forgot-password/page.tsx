import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "forgotPassword",
  "/forgot-password",
  { index: false },
);

export { default } from "@/features/site/auth/screens/forgot-password";
