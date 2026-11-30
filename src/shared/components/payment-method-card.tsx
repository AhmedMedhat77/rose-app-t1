import { PaymentMethodCardProps } from "@/features/payment/lib/types/types";
import { cn } from "cn";
import Image from "next/image";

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
      className={`group hover:bg-bg-soft mt-5 flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border transition ${
        selected ? "border-border-muted bg-bg-soft" : "border-border"
      }`}
    >
      <div className="flex w-full justify-center">
        <Image src={image} alt={title} className="h-auto w-[52%]" />
      </div>

      <div className="text-center">
        <p
          className={cn(
            `font-primary text-text-plain group-hover:text-text-maroon text-2xl leading-none font-semibold`,
            `${selected && "text-text-maroon"}`,
          )}
        >
          {title}
        </p>

        <p
          className={`font-mulish text-text-soft py-5 text-sm leading-[150%] font-semibold`}
        >
          {description}
        </p>
      </div>
    </button>
  );
}
