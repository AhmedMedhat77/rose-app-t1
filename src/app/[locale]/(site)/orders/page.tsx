import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("orders", "/orders", {
  index: false,
});

export { default } from "@/features/site/orders/screens/orders.screen";
