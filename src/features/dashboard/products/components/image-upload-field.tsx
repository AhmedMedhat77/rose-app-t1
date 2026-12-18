"use client";

import Image from "next/image";
import { Upload, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

import {
  PRODUCT_IMAGE_ACCEPT,
  PRODUCT_IMAGE_MAX_SIZE,
  PRODUCT_IMAGE_TYPES,
} from "../lib/constants/product.constant";

interface ImageUploadFieldProps {
  id: string;
  label: string;
  required?: boolean;
  mode: "single" | "multiple";
  value: File[];
  existingUrls?: string[];
  onChange: (files: File[]) => void;
  error?: string;
  disabled?: boolean;
  onRemoveExisting?: (url: string) => void;
}

export function ImageUploadField({
  id,
  label,
  required,
  mode,
  value,
  existingUrls = [],
  onChange,
  error,
  disabled,
  onRemoveExisting,
}: ImageUploadFieldProps) {
  const t = useTranslations("Dashboard");
  const [selectionErrors, setSelectionErrors] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const previewFiles = useMemo(
    () =>
      value.filter(
        (file) =>
          PRODUCT_IMAGE_TYPES.includes(
            file.type as (typeof PRODUCT_IMAGE_TYPES)[number],
          ) && file.size <= PRODUCT_IMAGE_MAX_SIZE,
      ),
    [value],
  );
  const objectUrls = useMemo(
    () => previewFiles.map((file) => URL.createObjectURL(file)),
    [previewFiles],
  );

  useEffect(
    () => () => objectUrls.forEach((url) => URL.revokeObjectURL(url)),
    [objectUrls],
  );

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const selected = Array.from(files);
    const invalidTypes = selected.some(
      (file) =>
        !PRODUCT_IMAGE_TYPES.includes(
          file.type as (typeof PRODUCT_IMAGE_TYPES)[number],
        ),
    );
    const oversizedFiles = selected.some(
      (file) => file.size > PRODUCT_IMAGE_MAX_SIZE,
    );
    setSelectionErrors([
      ...(invalidTypes ? [t("product-image-type")] : []),
      ...(oversizedFiles ? [t("product-image-size")] : []),
    ]);

    const accepted = selected.filter(
      (file) =>
        PRODUCT_IMAGE_TYPES.includes(
          file.type as (typeof PRODUCT_IMAGE_TYPES)[number],
        ) && file.size <= PRODUCT_IMAGE_MAX_SIZE,
    );
    if (accepted.length === 0) return;

    onChange(mode === "multiple" ? [...value, ...accepted] : [accepted[0]]);
  }

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className="text-text-default text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden="true" className="text-text-danger ms-1">
            *
          </span>
        )}
      </p>

      <div
        aria-invalid={Boolean(error) || selectionErrors.length > 0}
        className="border-border-soft bg-bg-plain aria-invalid:border-border-danger aria-invalid:ring-ring-danger flex min-h-12.5 items-center gap-3 rounded-lg border px-3 py-0"
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={PRODUCT_IMAGE_ACCEPT}
          multiple={mode === "multiple"}
          className="hidden"
          disabled={disabled}
          onChange={(event) => {
            handleFiles(event.target.files);
            event.target.value = "";
          }}
        />

        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
          {previewFiles.length === 0 && existingUrls.length === 0 && (
            <span className="text-text-muted min-w-0 truncate text-sm">
              {mode === "single"
                ? t("product-cover-placeholder")
                : t("product-gallery-placeholder")}
            </span>
          )}
        </div>

        <Button
          type="button"
          variant="subtle"
          className="text-maroon-500 hover:text-text-maroon shrink-0 border-0 bg-transparent text-sm hover:bg-transparent hover:dark:bg-transparent"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="size-4.5" aria-hidden="true" />
          {t("upload-file")}
        </Button>
      </div>
      {(existingUrls.length > 0 || previewFiles.length > 0) && (
        <div className="flex flex-wrap gap-2.5">
          {existingUrls.map((url) => (
            <div
              key={url}
              className="border-border-soft relative size-18 shrink-0 overflow-hidden rounded-md border"
            >
              <Image
                src={url}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
              {onRemoveExisting && (
                <Button
                  type="button"
                  size="icon-xs"
                  aria-label={t("remove-image")}
                  onClick={() => onRemoveExisting(url)}
                  className="bg-bg-plain hover:bg-bg-muted absolute inset-e-0 top-0"
                >
                  <X size={12} className="text-text-soft" aria-hidden="true" />
                </Button>
              )}
            </div>
          ))}
          {previewFiles.map((file, index) => (
            <div
              key={`${file.name}-${file.size}-${index}`}
              className="border-border-soft relative size-24 shrink-0 overflow-hidden rounded-md border"
            >
              <Image
                src={objectUrls[index]}
                alt={file.name}
                fill
                unoptimized
                sizes="96px"
                className="object-cover"
              />
              <Button
                type="button"
                size="icon-xs"
                aria-label={t("remove-image")}
                onClick={() => onChange(value.filter((item) => item !== file))}
                className="bg-bg-plain hover:bg-bg-muted absolute inset-e-0 top-0"
              >
                <X size={12} className="text-text-soft" aria-hidden="true" />
              </Button>
            </div>
          ))}
        </div>
      )}
      {error && (
        <p role="alert" className="text-text-danger text-sm">
          {error}
        </p>
      )}
      {selectionErrors.map((selectionError) => (
        <p
          key={selectionError}
          role="alert"
          className="text-text-danger text-sm"
        >
          {selectionError}
        </p>
      ))}
    </div>
  );
}
