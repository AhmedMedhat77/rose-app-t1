"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { Send } from "lucide-react";

import { TEAM_CONTACT_EMAIL } from "@/shared/lib/constants/team.constant";
import { Button } from "@/shared/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";

import {
  CONTACT_MESSAGE_MAX,
  createContactSchema,
} from "../lib/schemas/contact.schema";
import type { TContactFormValues } from "../lib/types/contact.types";
import { buildContactMailto } from "../lib/utils/contact-mailto.util";

const TEXT_FIELDS = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "subject", type: "text", autoComplete: "off" },
] as const;

export function ContactForm() {
  // Translation
  const t = useTranslations("ContactPage");

  // Form
  const form = useForm<TContactFormValues>({
    resolver: zodResolver(
      createContactSchema({
        nameRequired: t("nameRequired"),
        emailInvalid: t("emailInvalid"),
        subjectRequired: t("subjectRequired"),
        messageRequired: t("messageRequired"),
        messageTooLong: t("messageTooLong", { max: CONTACT_MESSAGE_MAX }),
      }),
    ),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  // Functions
  function onSubmit(values: TContactFormValues) {
    window.location.assign(buildContactMailto(TEAM_CONTACT_EMAIL, values));
    form.reset();
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="border-border-muted bg-bg-plain dark:bg-bg-subtle shadow-soft-lg rounded-xl border p-6 md:p-8"
    >
      <h2 className="text-text-maroon-700 dark:text-text-maroon text-2xl font-bold">
        {t("formTitle")}
      </h2>
      <p className="text-text-soft mt-2 text-sm">{t("formSubtitle")}</p>

      <FieldGroup className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {TEXT_FIELDS.map(({ name, type, autoComplete }) => (
            <Controller
              key={name}
              name={name}
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className={name === "subject" ? "sm:col-span-2" : undefined}
                >
                  <FieldLabel htmlFor={`contact-${name}`}>
                    {t(`${name}Label`)}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`contact-${name}`}
                    type={type}
                    autoComplete={autoComplete}
                    placeholder={t(`${name}Placeholder`)}
                    aria-invalid={fieldState.invalid}
                    isError={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          ))}
        </div>

        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Textarea
              {...field}
              id="contact-message"
              label={t("messageLabel")}
              placeholder={t("messagePlaceholder")}
              maxLength={CONTACT_MESSAGE_MAX}
              errorMessage={fieldState.error?.message}
            />
          )}
        />

        <Button type="submit" size="lg" className="w-full rounded-xl">
          {t("send")}
          <Send className="size-4 rtl:-scale-x-100" aria-hidden />
        </Button>
        <p className="text-text-soft text-center text-xs">{t("sendHint")}</p>
      </FieldGroup>
    </form>
  );
}
