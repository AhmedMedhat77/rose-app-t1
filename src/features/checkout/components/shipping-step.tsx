"use client";

import { MoveRight, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { Button } from "@/shared/ui/button";

import type {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../types/checkout.types";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

// TODO: replace with GET /api/addresses
const STATIC_ADDRESSES = [
  {
    id: "1",
    city: "Giza",
    street: "21 Ahmed Mohamed St., King Faisal St., Giza",
    phone: "+201012346578",
  },
  {
    id: "2",
    city: "Cairo",
    street: "14 Omar Ibn Akhatab St., Ramsis St., Cairo",
    phone: "+201112345678",
  },
  {
    id: "3",
    city: "Alexandria",
    street: "16 El-Gaish Rd, San Stefano, El-Raml 2, Alexandria",
    phone: "+201512345678",
  },
];

export default function ShippingStep({ onNext }: ICheckoutStepProps) {
  // Translation
  const t = useTranslations("Checkout");

  // Form
  const {
    register,
    formState: { errors },
  } = useFormContext<ICheckoutFormValues>();

  return (
    <section className="flex flex-col gap-6">
      <h2
        id="shipping-title"
        className="dark:text-secondary-foreground text-3xl font-semibold text-black"
      >
        {t("shippingTitle")}
      </h2>

      <div role="radiogroup" aria-labelledby="shipping-title">
        <ul className="-m-1 flex max-h-66 flex-col gap-3 overflow-y-auto p-1">
          {STATIC_ADDRESSES.map((address) => (
            <li key={address.id}>
              <Label
                className={
                  "group border-border-muted bg-bg-plain h-22.5 cursor-pointer gap-4 rounded-lg border p-4 text-black transition-colors " +
                  "has-checked:bg-bg-maroon-secondary has-checked:text-text-inverse has-checked:border-transparent " +
                  "has-focus-visible:ring-ring has-focus-visible:ring-2"
                }
              >
                <Input
                  type="radio"
                  value={address.id}
                  className="sr-only"
                  {...register("addressId", { required: true })}
                />

                <span className="flex flex-col gap-2">
                  <span className="text-2xl font-medium">{address.city}</span>
                  <span className="bg-bg-muted text-text-plain group-has-checked:bg-bg-inverse rounded-md px-2 py-0.5 text-sm group-has-checked:text-zinc-50 dark:group-has-checked:text-zinc-800">
                    {address.street}
                  </span>
                </span>

                <span className="flex items-center gap-2 justify-self-end">
                  <span className="bg-bg-maroon-secondary text-text-inverse group-has-checked:bg-bg-plain group-has-checked:text-text-primary flex size-7 items-center justify-center rounded-full">
                    <Phone aria-hidden="true" className="size-4" />
                  </span>
                  <span
                    dir="ltr"
                    className="text-text-soft group-has-checked:text-text-inverse text-[15px]"
                  >
                    {address.phone}
                  </span>
                </span>
              </Label>
            </li>
          ))}
        </ul>
      </div>

      {errors.addressId && (
        <p role="alert" className="text-text-danger text-sm">
          {errors.addressId.message}
        </p>
      )}
      <div className="flex items-center gap-4">
        <hr className="border-border-muted flex-1" />
        <span className="text-text-muted text-sm font-medium">{t("or")}</span>
        <hr className="border-border-muted flex-1" />
      </div>

      {/* TODO: opens the Addresses Modal (other ticket) */}
      <Button type="button" variant="secondary" className="w-full">
        {t("addNewAddress")}
      </Button>

      <div className="border-border-muted flex justify-end border-t pt-6">
        <Button type="button" onClick={onNext}>
          {t("next")}
          <MoveRight aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </div>
    </section>
  );
}
