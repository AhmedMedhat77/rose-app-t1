import SectionsTitle from "@/shared/components/sections-title";
import { useTranslations } from "next-intl";

export default function TitleGallery() {
  const t = useTranslations();

  return (
    <>
      <SectionsTitle
        mainTitle={`${t("Gallery.text")}`}
        sideTitle={`${t("Gallery.label")}`}
        className="mx-auto w-fit text-center"
      />
    </>
  );
}
