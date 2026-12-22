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
      className={`border-border-muted group flex w-full cursor-pointer flex-col items-center gap-4 rounded-xl border p-4 text-start transition ${
        selected ? "bg-bg-subtle" : ""
      }`}
    >
      {/* <div className="h-[195px] w-[195px]"> */}
      <Image
        src={image}
        alt={title}
        className="w-full"
        width={195}
        height={195}
      />
      {/* </div> */}

      <div className="text-center">
        <h3
          className={`text-text-plain group-hover:text-text-maroon hover:text-text-maroon pb-5 text-2xl leading-none font-semibold tracking-normal`}
        >
          {title}
        </h3>
        <p className="text-text-soft text-sm">{description}</p>
      </div>
    </button>
  );
}
