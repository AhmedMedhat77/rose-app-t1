"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useFormState, useWatch } from "react-hook-form";
import { useSession } from "next-auth/react";

import { useAddresses } from "@/features/site/addresses/hooks/use-addresses";
import { useDeliveryLocation } from "@/features/site/addresses/context/delivery-location-context";
import AddressesDialog from "@/features/site/addresses/components/addresses-dialog";

import AddressCard from "@/shared/components/address-card";
import { Button } from "@/shared/ui/button";

import type {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../lib/types/checkout.types";

import AddressListSkeleton from "../skeletons/address-list-skeleton";
import AddressListEmpty from "./address-list-empty";

export default function ShippingStep({ onNext }: ICheckoutStepProps) {
  const t = useTranslations("Checkout");

  // Session
  const { data: session, status } = useSession();
  const userId = session?.user?.id;

  const storageKey = userId ? `checkout-address-id:${userId}` : null;
  const restoredKey = useRef<string | null>(null);

  // State
  const [isAddressesOpen, setIsAddressesOpen] = useState(false);

  // Context
  const { setCity } = useDeliveryLocation();

  // Form
  const { setValue, control } = useFormContext<ICheckoutFormValues>();

  const selectedId = useWatch({
    control,
    name: "addressId",
  });

  const { errors } = useFormState({
    control,
    name: "addressId",
  });

  // Addresses
  const {
    data: addresses,
    isLoading,
    isError,
    isSuccess,
    refetch,
  } = useAddresses();

  const hasAddresses = isSuccess && addresses.length > 0;

  const selectedAddress = useMemo(
    () => addresses?.find((address) => address.id === selectedId),
    [addresses, selectedId],
  );

  // Handlers
  const handleSelectAddress = (addressId: string) => {
    setValue("addressId", addressId, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setIsAddressesOpen(false);
  };

  const handleOpenAddresses = () => {
    setIsAddressesOpen(true);
  };

  // Restore selected address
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

  // Persist selected address and update delivery city
  useEffect(() => {
    if (!isSuccess || !storageKey) return;

    if (restoredKey.current !== storageKey) return;

    if (selectedAddress) {
      localStorage.setItem(storageKey, selectedAddress.id);
      setCity(selectedAddress.city);
      return;
    }

    localStorage.removeItem(storageKey);
    setCity("");
  }, [isSuccess, storageKey, selectedAddress, setCity]);

  // UI
  const addAddressButton = (
    <Button
      type="button"
      variant="secondary"
      className="radius-md text-maroon-600 w-full"
      onClick={handleOpenAddresses}
    >
      {t("addNewAddress")}
    </Button>
  );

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
          <p className="text-text-danger">{errors.addressId?.message}</p>

          <Button type="button" variant="outline" onClick={() => refetch()}>
            {t("retry")}
          </Button>
        </div>
      )}

      {hasAddresses && (
        <div role="radiogroup" aria-labelledby="shipping-title">
          <ul className="-m-1 flex max-h-76.25 flex-col gap-3 overflow-y-auto p-1">
            {addresses.map((address) => (
              <li key={address.id}>
                <AddressCard address={address}>
                  <AddressCard.Selectable />
                </AddressCard>
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasAddresses && (
        <>
          <div className="flex items-center gap-4">
            <hr className="border-border-muted flex-1 dark:border-zinc-600" />

            <span className="text-text-muted text-lg font-semibold">
              {t("or")}
            </span>

            <hr className="border-border-muted flex-1 dark:border-zinc-600" />
          </div>

          {addAddressButton}
        </>
      )}

      {isSuccess && !hasAddresses && (
        <AddressListEmpty
          title={t("noAddresses")}
          description={t("noAddressesHint")}
        >
          {addAddressButton}
        </AddressListEmpty>
      )}

      <div className="border-border-muted flex justify-end border-t pt-6">
        <Button
          type="button"
          className="bg-bg-maroon-secondary"
          onClick={onNext}
          disabled={!hasAddresses || !selectedId}
        >
          {t("next")}
          <MoveRight aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </div>

      <AddressesDialog
        open={isAddressesOpen}
        onOpenChange={setIsAddressesOpen}
        selectedAddressId={selectedId ?? ""}
        onSelectAddress={handleSelectAddress}
      />
    </section>
  );
}
