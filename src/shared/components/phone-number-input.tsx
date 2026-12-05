"use client";

import { useLocale, useTranslations } from "next-intl";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

import { cn } from "cn";

interface PhoneNumberInputProps {
  value?: string; // E.164, e.g. "+201012345678"
  onChange?: (value: string) => void;
  onBlur?: () => void;
  id?: string; // so <FieldLabel htmlFor> works
  invalid?: boolean; // aria-invalid + error border
  disabled?: boolean;
  className?: string;
}
export function PhoneNumberInput({
  value = "",
  onChange,
  onBlur,
  id,
  invalid,
  disabled,
  className,
}: PhoneNumberInputProps) {
  const t = useTranslations("Input");
  const locale = useLocale();
  const isArabic = locale === "ar";
  return (
    <PhoneInput
      defaultCountry="eg"
      value={value}
      disabled={disabled}
      onChange={(phone) => onChange?.(phone)}
      placeholder={t("phoneNumber")}
      inputProps={{ id, onBlur, "aria-invalid": invalid, dir: "ltr" }}
      className={cn(
        "!relative !h-[3rem] !rounded-xl",
        "border-border-soft !bg-background border",
        "hover:ring-ring-default hover:border-border-default hover:ring-3",
        "focus:border-border-primary focus-visible:border-border-primary focus-visible:ring-ring-default focus-visible:ring-3",
        "focus-within:!ring-ring focus-within:!ring-2",
        className,
      )}
      inputClassName={cn(
        "!w-full !h-full !rounded-xl",
        "!border-0 !bg-transparent",
        "!text-sm !font-normal !text-foreground",
        "!outline-none",
        "placeholder:!text-muted-foreground",
        "focus:!border-0 focus:!ring-0",
        // isArabic ? "!text-right" : "!text-left",
      )}
      countrySelectorStyleProps={{
        buttonClassName: cn(
          "!h-full !border-0 !bg-transparent",
          "hover:!bg-transparent",
          isArabic ? "!rounded-r-xl" : "!rounded-l-xl",
        ),
        flagClassName: cn(
          "!rounded-sm",
          isArabic ? "!-translate-x-1" : "!translate-x-1",
        ),
        dropdownArrowClassName: "ms-1 !text-muted-foreground",
        dropdownStyleProps: {
          className: cn(
            "!z-[9999] !rounded-lg",
            "relative inset-s-0 !border !border-input",
            "!bg-background !text-foreground",
            isArabic ? "[direction:rtl]" : "[direction:ltr]",
          ),
        },
      }}
    />
  );
}
