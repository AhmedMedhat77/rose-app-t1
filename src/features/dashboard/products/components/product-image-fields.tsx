"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon, ImagesIcon } from "lucide-react";
import { Controller, type Control } from "react-hook-form";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Field } from "@/shared/ui/field";

import type { TProductFormFields } from "../lib/types/product-form.types";
import { ImageUploadField } from "./image-upload-field";

type ProductPreview =
  { kind: "cover"; url: string } | { kind: "gallery"; urls: string[] };

interface ProductImageFieldsProps {
  control: Control<TProductFormFields>;
  mode: "add" | "edit";
  isPending: boolean;
  cover: string | null;
  gallery: string[];
}

interface ProductPreviewDialogProps {
  preview: ProductPreview | null;
  onOpenChange: (open: boolean) => void;
  coverTitle: string;
  galleryTitle: string;
}

function ProductPreviewDialog({
  preview,
  onOpenChange,
  coverTitle,
  galleryTitle,
}: ProductPreviewDialogProps) {
  return (
    <Dialog open={preview !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {preview?.kind === "cover" ? coverTitle : galleryTitle}
          </DialogTitle>
        </DialogHeader>
        {preview?.kind === "cover" && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={preview.url}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 600px"
              className="object-contain"
            />
          </div>
        )}
        {preview?.kind === "gallery" && (
          <div className="grid max-h-[70vh] grid-cols-2 gap-3 overflow-y-auto">
            {preview.urls.map((url) => (
              <div
                key={url}
                className="relative aspect-square overflow-hidden rounded-lg"
              >
                <Image
                  src={url}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function ProductImageFields({
  control,
  mode,
  isPending,
  cover,
  gallery,
}: ProductImageFieldsProps) {
  const t = useTranslations("Dashboard");
  const [preview, setPreview] = useState<ProductPreview | null>(null);

  return (
    <>
      {mode === "add" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="cover"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <ImageUploadField
                  id="product-cover"
                  label={t("product-cover-image")}
                  required
                  mode="single"
                  value={field.value ? [field.value] : []}
                  existingUrls={cover ? [cover] : undefined}
                  onChange={(files) => field.onChange(files[0])}
                  error={fieldState.error?.message}
                  disabled={isPending}
                />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="gallery"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <ImageUploadField
                  id="product-gallery"
                  label={t("product-gallery")}
                  required
                  mode="multiple"
                  value={field.value ?? []}
                  existingUrls={gallery}
                  onChange={(files) => field.onChange(files)}
                  error={fieldState.error?.message}
                  disabled={isPending}
                />
              </Field>
            )}
          />
        </div>
      ) : (
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            className="text-text-info border-border-muted"
            type="button"
            variant="outline"
            size="sm"
            disabled={!cover}
            onClick={() => cover && setPreview({ kind: "cover", url: cover })}
          >
            <ImageIcon className="text-text-info size-4.5" aria-hidden="true" />
            {t("view-product-cover")}
          </Button>
          <Button
            className="text-text-info border-border-muted"
            type="button"
            variant="outline"
            size="sm"
            disabled={gallery.length === 0}
            onClick={() =>
              gallery.length > 0 &&
              setPreview({ kind: "gallery", urls: gallery })
            }
          >
            <ImagesIcon
              className="text-text-info size-4.5"
              aria-hidden="true"
            />
            {t("view-product-gallery")}
          </Button>
        </div>
      )}
      {mode === "edit" && (
        <ProductPreviewDialog
          preview={preview}
          onOpenChange={(open) => !open && setPreview(null)}
          coverTitle={t("view-product-cover")}
          galleryTitle={t("view-product-gallery")}
        />
      )}
    </>
  );
}
