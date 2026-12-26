import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("register", "/register", {
  index: false,
});

export { default } from "@/features/site/auth/screens/register.screen";
