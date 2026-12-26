"use client";

import Image from "next/image";

interface PaymentMethodCardProps {
  title: string;
  description: string;
  image: string;
  selected: boolean;
  onClick: () => void;
}

export default function PaymentMethodCard({
  title,
  description,
  image,
  selected,
  onClick,
}: PaymentMethodCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`border-border-muted group flex h-full w-full cursor-pointer flex-col items-center gap-2.5 rounded-xl border p-4 text-start transition ${
        selected ? "bg-bg-subtle" : ""
      }`}
    >
      <div className="relative aspect-square w-full max-w-48.75">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 40vw, 195px"
          className="object-contain"
        />
      </div>

      <div className="text-center">
        <h3
          className={`group-hover:text-text-maroon hover:text-text-maroon pb-5 text-2xl leading-none font-semibold tracking-normal ${selected ? "text-text-maroon" : "text-text-plain"}`}
        >
          {title}
        </h3>
        <p className="text-text-soft text-sm">{description}</p>
      </div>
    </button>
  );
}
