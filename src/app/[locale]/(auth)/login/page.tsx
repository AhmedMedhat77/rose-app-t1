import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("login", "/login", {
  index: false,
});

export { default } from "@/features/site/auth/screens/login.screen";
