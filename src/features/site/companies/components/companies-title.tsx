import { useTranslations } from "next-intl";

export default function CompaniesTitle() {
  const t = useTranslations();
  return (
    <h2 className="font-primary text-text-maroon-700 text-center text-2xl leading-snug font-bold sm:text-3xl lg:text-4xl">
      {t("TrustedCompanies.trustedOver")} 
      <span className="text-soft-pink-500">
        {t("TrustedCompanies.increasedAmount")}{" "}
      </span>
      {t("TrustedCompanies.Companies")}
    </h2>
  );
}
