"use client";

import Image, { type StaticImageData } from "next/image";

interface PaymentMethodCardProps {
  title: string;
  description: string;
  image: StaticImageData;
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
      className={`group flex w-full cursor-pointer flex-col items-center gap-4 rounded-xl border p-4 text-start transition ${
        selected
          ? "border-bg-maroon-secondary"
          : "hover:border-border-primary dark:border-border-soft border-gray-200"
      }`}
    >
      <div className="h-[195px] w-[196px]">
        <Image src={image} alt={title} className="w-full" />
      </div>

      <div className="text-center">
        <h3 className="font-primary group-hover:text-text-maroon hover:text-text-maroon pb-5 text-2xl leading-none font-semibold tracking-normal">
          {title}
        </h3>
        <p className="text-text-subtle text-sm">{description}</p>
      </div>
    </button>
  );
}
