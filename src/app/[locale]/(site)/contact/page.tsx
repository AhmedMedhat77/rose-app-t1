import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { ContactForm } from "@/features/contact/components/contact-form";
import { DummyNotice } from "@/shared/components/dummy-notice";

export default async function ContactPage() {
  const t = await getTranslations("Contact");

  const info = [
    {
      icon: Mail,
      label: t("info.emailLabel"),
      value: t("info.email"),
      ltr: true,
    },
    {
      icon: Phone,
      label: t("info.phoneLabel"),
      value: t("info.phone"),
      ltr: true,
    },
    {
      icon: Clock,
      label: t("info.hoursLabel"),
      value: t("info.hours"),
      ltr: false,
    },
    {
      icon: MapPin,
      label: t("info.addressLabel"),
      value: t("info.address"),
      ltr: false,
    },
  ];

  return (
    <section className="px-4 py-10 sm:px-8 md:px-12 md:py-14 lg:px-20">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">
          {t.rich("subtitle", {
            faq: (chunks) => (
              <Link
                href="/faqs"
                className="text-primary font-medium underline underline-offset-4"
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      </header>

      <DummyNotice className="mb-8" />

      <div className="grid gap-10 md:grid-cols-[2fr_3fr]">
        <dl className="space-y-5">
          {info.map(({ icon: Icon, label, value, ltr }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon
                className="text-primary mt-0.5 size-5 shrink-0"
                aria-hidden
              />
              <div>
                <dt className="text-muted-foreground text-sm">{label}</dt>
                <dd className="font-medium">
                  {ltr ? <bdi dir="ltr">{value}</bdi> : value}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        <section
          aria-labelledby="contact-form-title"
          className="rounded-lg border p-6"
        >
          <h2 id="contact-form-title" className="mb-4 text-lg font-medium">
            {t("form.title")}
          </h2>
          <ContactForm />
        </section>
      </div>
    </section>
  );
}
