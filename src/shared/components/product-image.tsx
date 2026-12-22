"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

type ProductImageProps = Omit<ImageProps, "src" | "fill"> & {
  src?: string | null;
};

// Fills its positioned parent. Shows a placeholder background when the
// product has no cover or the cover fails to load.
export function ProductImage({ src, alt, ...props }: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        aria-hidden="true"
        className="bg-bg-muted absolute inset-0 bg-[url(/images/logo.png)] bg-size-[40%] bg-center bg-no-repeat"
      />
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      fill
      onError={() => setFailedSrc(src)}
    />
  );
}
