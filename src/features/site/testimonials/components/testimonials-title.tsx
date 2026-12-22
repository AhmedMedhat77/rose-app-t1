import SectionsTitle from "@/shared/components/sections-title";
import { useTranslations } from "next-intl";

export default function TestimonialsTitle() {
  const t = useTranslations();

  return (
    <SectionsTitle
      mainTitle={`${t("Testimonials.text")}`}
      sideTitle={`${t("Testimonials.label")}`}
      className="items-start text-start"
    />
  );
}
