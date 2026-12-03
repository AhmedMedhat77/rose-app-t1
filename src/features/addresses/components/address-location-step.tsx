// "use client";

// import { ArrowLeft } from "lucide-react";
// import { useTranslations } from "next-intl";

// import { Button } from "@/shared/ui/button";

// interface IAddressLocationStepProps {
//   submitLabel: string;
//   onBack: () => void;
//   onSubmit: (location: { latitude: number; longitude: number }) => void;
//   isPending?: boolean;
// }

// export default function AddressLocationStep({
//   submitLabel,
//   onBack,
//   onSubmit,
//   isPending = false,
// }: IAddressLocationStepProps) {
//   // Translation
//   const t = useTranslations("Addresses");

//   // Functions
//   // Temporary coordinates until the map is implemented.
//   function handleSubmit() {
//     onSubmit({
//       latitude: 0,
//       longitude: 0,
//     });
//   }

//   return (
//     <div className="flex flex-col gap-4">
//       <div className="flex items-center gap-2">
//         <Button
//           type="button"
//           size="icon-sm"
//           className="bg-bg-maroon-secondary rounded-full"
//           aria-label={t("back")}
//           onClick={onBack}
//         >
//           <ArrowLeft aria-hidden="true" size={20} className="rtl:rotate-180" />
//         </Button>

//         <p className="text-text-maroon text-2xl font-medium">
//           {t("findYourLocation")}
//         </p>
//       </div>

//       {/* TODO (الخطوة الجاية): الخريطة وزرار Find My Location */}
//       <div className="bg-bg-muted text-text-muted flex h-64 items-center justify-center rounded-lg text-sm">
//         {t("mapPlaceholder")}
//       </div>

//       <Button
//         type="button"
//         className="bg-bg-maroon-secondary w-full"
//         onClick={handleSubmit}
//         loading={isPending}
//         disabled={isPending}
//       >
//         {submitLabel}
//       </Button>
//     </div>
//   );
// }

"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowLeft, MapPinHouse } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

import type { IAddressLocation } from "./address-map";

// Load map only on the client side.
const AddressMap = dynamic(() => import("./address-map"), {
  ssr: false,
  loading: () => (
    <div className="bg-bg-muted flex h-full items-center justify-center rounded-lg">
      Loading map...
    </div>
  ),
});

interface IAddressLocationStepProps {
  submitLabel: string;
  onBack: () => void;
  onSubmit: (location: IAddressLocation) => void;
  initialLocation?: IAddressLocation | null;
  isPending?: boolean;
}

export default function AddressLocationStep({
  submitLabel,
  onBack,
  onSubmit,
  initialLocation = null,
  isPending = false,
}: IAddressLocationStepProps) {
  // Translation
  const t = useTranslations("Addresses");

  // State
  const [location, setLocation] = useState<IAddressLocation | null>(
    initialLocation,
  );

  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  // Functions
  function handleFindMyLocation() {
    if (!navigator.geolocation) {
      setLocationError(t("locationNotSupported"));
      return;
    }

    setIsLocating(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setIsLocating(false);
      },
      () => {
        setLocationError(t("locationError"));
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  }

  function handleSubmit() {
    if (!location) {
      setLocationError(t("selectLocation"));
      return;
    }

    onSubmit(location);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="border-border-muted flex items-center gap-2 border-b pb-3">
        <Button
          type="button"
          size="icon-sm"
          className="bg-bg-maroon-secondary rounded-full"
          aria-label={t("back")}
          onClick={onBack}
        >
          <ArrowLeft aria-hidden="true" size={20} className="rtl:rotate-180" />
        </Button>

        <p className="text-text-maroon text-2xl font-medium">
          {t("findYourLocation")}
        </p>
      </div>

      {/* Map */}
      <div className="relative h-81.5 w-full overflow-hidden rounded-lg">
        <AddressMap
          location={location}
          onLocationChange={(nextLocation) => {
            setLocation(nextLocation);
            setLocationError("");
          }}
        />

        {/* Find My Location */}
        <Button
          type="button"
          variant="outline"
          className="text-text-maroon border-text-maroon dark:hover:bg-bg-subtle absolute inset-e-4 top-4 z-1000"
          onClick={handleFindMyLocation}
          disabled={isLocating || isPending}
          loading={isLocating}
        >
          <MapPinHouse aria-hidden="true" className="size-5" />
          {t("findMyLocation")}
        </Button>
      </div>

      {/* Selected Coordinates */}
      {location && (
        <p className="text-text-muted text-xs" dir="ltr">
          Latitude: {location.latitude.toFixed(6)} | Longitude:{" "}
          {location.longitude.toFixed(6)}
        </p>
      )}

      {/* Error */}
      {locationError && (
        <p role="alert" className="text-destructive text-sm">
          {locationError}
        </p>
      )}

      {/* Submit */}
      <Button
        type="button"
        className="bg-bg-maroon-secondary w-full"
        onClick={handleSubmit}
        loading={isPending}
        disabled={isPending || !location}
      >
        {submitLabel}
      </Button>
    </div>
  );
}
