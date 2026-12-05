"use client";

import { Phone } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { ICheckoutFormValues } from "../lib/types/checkout.types";
import { IAddress } from "@/features/addresses/lib/types/addresses.types";

export default function AddressCard({ address }: { address: IAddress }) {
  const { register } = useFormContext<ICheckoutFormValues>();

  return (
    <Label className="group border-border-soft bg-bg-plain text-text-plain has-checked:bg-bg-maroon-secondary has-checked:text-text-inverse has-focus-visible:ring-ring flex h-22.75 cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 transition-colors has-checked:border-transparent has-focus-visible:ring-2">
      <input
        type="radio"
        value={address.id}
        className="sr-only"
        aria-live="polite"
        {...register("addressId")}
      />

      <span className="flex min-w-0 flex-col items-start gap-2">
        <span className="text-xl font-medium">{address.city}</span>
        <span className="bg-bg-muted text-text-default group-has-checked:bg-bg-inverse group-has-checked:text-text-inverse max-w-full truncate rounded-md px-2 py-0.5 text-sm">
          {address.street}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-2">
        <span className="bg-bg-maroon-secondary text-text-inverse group-has-checked:bg-bg-plain group-has-checked:text-text-primary flex size-7 items-center justify-center rounded-full">
          <Phone aria-hidden="true" className="text-maroon-600 size-4" />
        </span>
        <span
          dir="ltr"
          className="text-text-soft group-has-checked:text-text-inverse text-lg"
        >
          {address.phone}
        </span>
      </span>
    </Label>
  );
}
