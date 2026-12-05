"use client";

import { useEffect, useState } from "react";
import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useFormState, useWatch } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import FetchFeedback from "@/shared/components/fetch-feedback";

import { useAddresses } from "@/features/addresses/hooks/use-addresses";
import { useDeliveryLocation } from "@/features/addresses/context/delivery-location-context";
import AddressesDialog from "@/features/addresses/components/addresses-dialog";

import AddressListSkeleton from "../skeletons/address-list-skeleton";
import AddressListEmpty from "./address-list-empty";
import {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../lib/types/checkout.types";

import AddressCard from "@/shared/components/address-card";

export default function ShippingStep({ onNext }: ICheckoutStepProps) {
  const t = useTranslations("Checkout");
  //State
  const [isAddressesOpen, setIsAddressesOpen] = useState(false);

  const { setCity } = useDeliveryLocation();

  const { setValue, control } = useFormContext<ICheckoutFormValues>();

  const selectedId = useWatch({
    control,
    name: "addressId",
  });

  const { errors } = useFormState({
    control,
    name: "addressId",
  });

  const {
    data: addresses,
    isLoading,
    isError,
    isSuccess,
    refetch,
  } = useAddresses();

  const hasAddresses = isSuccess && addresses.length > 0;

  // Select address from dialog
  const handleSelectAddress = (addressId: string) => {
    setValue("addressId", addressId, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setIsAddressesOpen(false);
  };

  // Update delivery city when selected address changes
  useEffect(() => {
    if (!isSuccess) return;

    const selectedAddress = addresses.find(
      (address) => address.id === selectedId,
    );

    if (selectedAddress) {
      setCity(selectedAddress.city);
      return;
    }

    const nextAddress = addresses.length === 1 ? addresses[0] : null;
    const nextId = nextAddress?.id ?? "";

    if (selectedId !== nextId) {
      setValue("addressId", nextId);
    }

    setCity(nextAddress?.city ?? "");
  }, [isSuccess, addresses, selectedId, setValue, setCity]);

  const addAddressButton = (
    <Button
      type="button"
      variant="secondary"
      className="radius-md text-maroon-600 w-full"
      onClick={() => setIsAddressesOpen(true)}
    >
      <AddressesDialog
        open={isAddressesOpen}
        onOpenChange={setIsAddressesOpen}
      />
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
              <li key={address.id}>
                <AddressCard key={address.id} address={address}>
                  <AddressCard.Selectable />
                </AddressCard>
              </li>
            ))}
          </ul>
        </div>
      )}

      {errors.addressId && (
        <FetchFeedback>{t("addressRequired")}</FetchFeedback>
      )}

      {isSuccess && hasAddresses && (
        <>
          <div className="flex items-center gap-4">
            <hr className="border-border-muted flex-1" />
            <span className="text-text-muted text-lg font-semibold">
              {t("or")}
            </span>
            <hr className="border-border-muted flex-1" />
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
          disabled={!isSuccess || !hasAddresses}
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
