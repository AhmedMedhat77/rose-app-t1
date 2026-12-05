"use client";

import { useEffect, useState } from "react";
import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useFormState, useWatch } from "react-hook-form";
import { useSession } from "next-auth/react";
import { useRef } from "react";
import { Button } from "@/shared/ui/button";
import { useAddresses } from "@/features/addresses/hooks/use-addresses";
import { useDeliveryLocation } from "@/features/addresses/context/delivery-location-context";
import AddressesDialog from "@/features/addresses/components/addresses-dialog";
import AddressListSkeleton from "../skeletons/address-list-skeleton";
import type {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../types/checkout.types";

import AddressCard from "@/shared/components/address-card";

export default function ShippingStep({ onNext }: ICheckoutStepProps) {
  // Translations
  const t = useTranslations("Checkout");
  // state
  const { data: session, status } = useSession();
  const userId = session?.user?.id;
  const storageKey = userId ? `checkout-address-id:${userId}` : null;

  const restoredKey = useRef<string | null>(null);
  const [open, setOpen] = useState(false);
  // Context
  const { setCity } = useDeliveryLocation();
  const { setValue, control } = useFormContext<ICheckoutFormValues>();
  // watch selected address id from form state
  const selectedId = useWatch({
    control,
    name: "addressId",
  });
  // form state
  const { errors } = useFormState({
    control,
    name: "addressId",
  });
  // data
  const {
    data: addresses,
    isLoading,
    isError,
    isSuccess,
    refetch,
  } = useAddresses();

  const hasAddresses = isSuccess && addresses.length > 0;
  // function
  const handleSelectAddress = (addressId: string) => {
    setValue("addressId", addressId, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setOpen(false);
  };
  // effects
  useEffect(() => {
    if (!isSuccess || status !== "authenticated" || !storageKey) return;

    if (restoredKey.current === storageKey) return;

    const savedAddressId = localStorage.getItem(storageKey);

    const savedAddress = addresses.find(
      (address) => address.id === savedAddressId,
    );

    const nextAddress =
      savedAddress ?? (addresses.length === 1 ? addresses[0] : null);

    restoredKey.current = storageKey;

    setValue("addressId", nextAddress?.id ?? "", {
      shouldValidate: true,
    });
  }, [isSuccess, addresses, status, storageKey, setValue]);

  // Save selected address and update delivery city
  useEffect(() => {
    if (!isSuccess || !storageKey) return;

    if (restoredKey.current !== storageKey) return;

    const selectedAddress = addresses.find(
      (address) => address.id === selectedId,
    );

    if (selectedAddress) {
      localStorage.setItem(storageKey, selectedAddress.id);
      setCity(selectedAddress.city);
      return;
    }

    localStorage.removeItem(storageKey);
    setCity("");
  }, [isSuccess, addresses, selectedId, storageKey, setCity]);
  return (
    <section className="flex flex-col gap-6">
      <h2
        id="shipping-title"
        className="dark:text-secondary-foreground text-text-plain text-3xl font-semibold"
      >
        {t("shippingTitle")}
      </h2>

      {isLoading && <AddressListSkeleton label={t("addressesLoading")} />}

      {isError && (
        <div role="alert" className="flex flex-col items-start gap-3">
          <p className="text-text-danger" id="address-error" role="alert">
            {errors.addressId?.message}
          </p>

          <Button type="button" variant="outline" onClick={() => refetch()}>
            {t("retry")}
          </Button>
        </div>
      )}

      {isSuccess && hasAddresses && (
        <div role="radiogroup" aria-labelledby="shipping-title">
          <ul className="-m-1 flex max-h-76.25 flex-col gap-3 overflow-y-auto p-1">
            {addresses.map((address) => (
              <AddressCard key={address.id} address={address}>
                <AddressCard.Selectable />
              </AddressCard>
            ))}
          </ul>
        </div>
      )}
      {isSuccess && hasAddresses && (
        <div className="flex items-center gap-4">
          <hr className="border-border-muted flex-1 dark:border-zinc-600" />
          <span className="text-text-muted text-sm font-medium">{t("or")}</span>
          <hr className="border-border-muted flex-1 dark:border-zinc-600" />
        </div>
      )}

      {isSuccess && (
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={() => setOpen(true)}
        >
          {t("addNewAddress")}
        </Button>
      )}

      <div className="border-border-muted flex justify-end border-t pt-6">
        <Button
          type="button"
          className="bg-bg-maroon-secondary"
          onClick={onNext}
          disabled={!isSuccess || !hasAddresses || !selectedId}
        >
          {t("next")}
          <MoveRight aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </div>

      <AddressesDialog
        open={open}
        onOpenChange={setOpen}
        selectedAddressId={selectedId ?? ""}
        onSelectAddress={handleSelectAddress}
      />
    </section>
  );
}
