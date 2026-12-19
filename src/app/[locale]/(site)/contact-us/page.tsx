import { ContactScreen } from "@/features/site/contact/screens/contact.screen";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("contact", "/contact");

export default function ContactUsPage() {
  return <ContactScreen />;
}
