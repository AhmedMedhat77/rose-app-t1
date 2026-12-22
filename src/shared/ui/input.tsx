"use client";
import { Button } from "@base-ui/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Eye, EyeOff, Search, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";
const defaultInputStyle = cn(
  "rounded-lg min-h-4",
  "border border-border-soft",
  "px-4 py-2.5",
  "gap-2",
  "opacity-100",
  "hover:ring-ring-default hover:ring-3 hover:border-border-default",
  "dark:bg-bg-soft",
  "focus:border-border-primary focus-visible:border-border-primary focus-visible:ring-ring-default focus-visible:ring-3",
  "aria-invalid:border-border-danger aria-invalid:ring-ring-danger aria-invalid:hover:border-border-danger aria-invalid:focus:border-border-danger aria-invalid:focus-visible:border-border-danger aria-invalid:ring-3",
);
const errorInputStyle = cn(
  "text-text-danger border-border-danger ring-ring-danger ring-3 hover:border-danger hover:ring-ring-danger hover:ring-3",
);
const inputVariants = cva(
  "flex w-full  rounded-md border bg-transparent px-3 py-2 text-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: defaultInputStyle,
        search: defaultInputStyle,
        number: defaultInputStyle,
        upload: defaultInputStyle,
        password: defaultInputStyle,
      },
      inputSize: {
        default: "h-[3.0rem]",
        sm: "h-[3.0rem]",
        lg: "h-[3.0rem]",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  },
);
export interface InputProps
  extends
    React.ComponentProps<"input">,
    VariantProps<typeof inputVariants>,
    sideEffect {}
interface sideEffect {
  label?: string;
  isError?: boolean;
  isDisabled?: boolean;
  error?: string;
  onFileChange?: (file: File) => void;
}
function Input({
  className,
  type,
  variant,
  inputSize,
  label,
  isError,
  isDisabled,
  onFileChange,
  error,
  ...props
}: InputProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const t = useTranslations("Input");
  const [passwordInput, setPasswordInput] = React.useState<string>("password");
  const [fileName, setFileName] = React.useState<File | undefined>();
  return (
    <div className="space-y-1.5">
      {label && (
        <p
          className={cn(
            isError === true
              ? "text-text-danger"
              : isDisabled === true
                ? "text-text-muted"
                : "text-text-default dark:text-text-soft",
            "text-[0.9rem] leading-[100%] font-medium tracking-[0%]",
          )}
        >
          {label}
        </p>
      )}
      <div className="relative">
        {variant === "search" && (
          <Search
            size={18}
            className={cn(
              "text-text-muted absolute inset-5 top-1/2 z-5 -translate-y-1/2",
            )}
          />
        )}
        {variant === "upload" ? (
          <div
            className={cn(
              defaultInputStyle,
              "relative flex h-12.25 items-center justify-between gap-3 text-start",
              isError === true && errorInputStyle,
            )}
          >
            <input
              ref={fileRef}
              name={props.name}
              accept={props.accept}
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setFileName(file);
                  onFileChange?.(file);
                }
              }}
            />

            <p className="text-text-soft min-w-0 truncate text-sm">
              {fileName?.name}
            </p>

            <Button
              type="button"
              id={props.id}
              aria-labelledby={props["aria-labelledby"]}
              aria-describedby={props["aria-describedby"]}
              className="text-primary focus-visible:ring-ring flex shrink-0 cursor-pointer items-center gap-2 rounded-sm text-sm focus-visible:ring-2 focus-visible:outline-none"
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={18} aria-hidden />
              <span id={props.id && `${props.id}-action`}>
                {t("uploadFile")}
              </span>
            </Button>
          </div>
        ) : (
          <div className="relative w-full">
            <input
              type={
                variant === "number"
                  ? "number"
                  : variant === "password"
                    ? passwordInput
                    : type
              }
              autoComplete={
                type === "email"
                  ? "email"
                  : type === "password"
                    ? "password"
                    : props.autoComplete
              }
              data-slot="input"
              disabled={isDisabled === true}
              placeholder={
                variant === "search"
                  ? t("searchPlaceholder")
                  : variant === "number"
                    ? t("numberPlaceholder")
                    : undefined
              }
              className={cn(
                inputVariants({ variant, inputSize }),
                variant === "search" && "ps-11",
                variant === "password" && "pe-10",
                "placeholder:text-text-muted",
                isError === true && errorInputStyle,
                className,
              )}
              {...props}
            />
            {variant === "password" && (
              <button
                type="button"
                onClick={() =>
                  setPasswordInput((prev) =>
                    prev === "password" ? "text" : "password",
                  )
                }
                className={cn(
                  "text-text-muted absolute inset-e-3 top-1/2 flex -translate-y-1/2 items-center justify-center",
                )}
                aria-label={
                  passwordInput === "password"
                    ? t("showPassword")
                    : t("hidePassword")
                }
              >
                {passwordInput === "password" ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            )}
          </div>
        )}
      </div>
      {error && <p className="text-bg-danger text-sm font-medium">{error}</p>}
    </div>
  );
}
export { Input, inputVariants };
