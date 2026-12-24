"use client";

import { useForm } from "react-hook-form";
import { INewsLetterFormValues } from "../lib/types/newsletter";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema } from "../lib/schemas/newsletter.schema";
import { useTranslations } from "next-intl";
import { useSubscribe } from "../hooks/use-subscribe";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { ArrowRight } from "lucide-react";
export default function NewsletterForm() {
  //Translation
  const t = useTranslations("Footer");

  const { isPending, subscribe } = useSubscribe();

  //Form
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<INewsLetterFormValues>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(newsletterSchema(t)),
  });

  //Submit Function

  const onSubmit = async ({ email }: INewsLetterFormValues) => {
    subscribe(email, {
      onSuccess: (result) => {
        if (result === "subscribed") reset();
      },
    });
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2"
    >
      <div className="flex flex-col gap-2 sm:relative">
        <Input
          type="email"
          placeholder={t("emailPlaceholder")}
          aria-label={t("emailPlaceholder")}
          className="h-12 w-full min-w-0 rounded-full border-0 bg-zinc-600 ps-6 text-base font-medium text-white placeholder:text-zinc-300 focus-visible:ring-2 focus-visible:outline-none sm:pe-40"
          {...register("email")}
        />

        <Button
          type="submit"
          variant="secondary"
          disabled={isPending}
          loading={isPending}
          className="dark:bg-bg-primary dark:text-text-inverse flex h-12 w-full items-center gap-3 rounded-full px-6 sm:absolute sm:inset-y-0 sm:inset-e-0 sm:h-full sm:w-auto"
        >
          {t("subscribe")}
          <ArrowRight className="rtl:rotate-180" />
        </Button>
      </div>

      {errors.email && (
        <p
          role="alert"
          className="dark:text-text-danger ps-6 text-sm text-red-400"
        >
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
