"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";

import { useLogin } from "../hooks/use-login";
import { createLoginSchema } from "@/features/site/auth/lib/schemas/login.schema";
import { Link } from "@/i18n/navigation";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { TLoginFormValues } from "../lib/types";
import FormTitle from "./shared/form-title";
import FormDivider from "./shared/form-divider";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

interface LoginFormProps {
  variant?: "page" | "popover";
}

export default function LoginForm({ variant = "page" }: LoginFormProps) {
  // Translation
  const t = useTranslations("Login");

  // State
  const { mutate: login, isPending } = useLogin();

  // Form
  const { handleSubmit, control } = useForm<TLoginFormValues>({
    resolver: zodResolver(
      createLoginSchema({
        usernameRequired: t("usernameRequired"),
        passwordRequired: t("passwordRequired"),
      }),
    ),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Functions

  const onSubmit = handleSubmit((values) => {
    login(values, {
      onSuccess: (response) => {
        if (response.url) {
          window.location.assign(response.url);
        }
      },
      onError: () => {
        addToast(TOAST_STATE.Unsuccessful, t("invalidCredentials"));
      },
    });
  });

  const isPopover = variant === "popover";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className={isPopover ? "w-full space-y-4 p-4" : "w-full space-y-4"}
    >
      {!isPopover && (
        <div>
          <FormTitle title={t("title")} />
        </div>
      )}

      <Controller
        name="username"
        control={control}
        render={({ field, fieldState }) => (
          <Input
            {...field}
            label={t("username")}
            type="text"
            autoComplete={isPopover ? undefined : "username"}
            placeholder={t("usernamePlaceholder")}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field, fieldState }) => (
          <Input
            {...field}
            label={t("password")}
            placeholder={t("passwordPlaceholder")}
            type={isPopover ? "password" : undefined}
            variant={isPopover ? undefined : "password"}
            autoComplete={isPopover ? undefined : "current-password"}
            error={fieldState.error?.message}
          />
        )}
      />

      <div className="flex justify-end pt-0.5">
        <Link
          href="/forgot-password"
          className="text-primary text-xs font-semibold transition-colors hover:underline"
        >
          {t("forgotPassword")}
        </Link>
      </div>

      <Button className="w-full" type="submit" loading={isPending}>
        {t("submit")}
      </Button>

      {!isPopover && (
        <>
          <FormDivider />
          <div className="pt-4 text-center">
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-50">
              {t("noAccount")}{" "}
              <Link
                href="/register"
                className="text-primary font-bold hover:underline"
              >
                {t("createAccount")}
              </Link>
            </p>
          </div>
        </>
      )}
    </form>
  );
}
