"use client";

import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
  ZoomControl,
} from "react-leaflet";
import { useLocale } from "next-intl";

export interface IAddressLocation {
  latitude: number;
  longitude: number;
}

interface IAddressMapProps {
  location: IAddressLocation | null;
  onLocationChange: (location: IAddressLocation) => void;
}

// Default map center: Cairo, Egypt.
const DEFAULT_CENTER: [number, number] = [30.0444, 31.2357];

// Custom location pin marker.
const locationIcon = L.divIcon({
  className: "",
  html: `
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 46"
      xmlns="http://www.w3.org/2000/svg"
      style="filter: drop-shadow(0 2px 3px rgba(0,0,0,0.3));"
    >
      <path
        d="M18 1C8.6 1 1 8.6 1 18C1 30 18 45 18 45C18 45 35 30 35 18C35 8.6 27.4 1 18 1Z"
        fill="var(--bg-primary)"
        stroke="var(--bg-plain)"
        stroke-width="2"
      />
      <circle
        cx="18"
        cy="18"
        r="6"
        fill="var(--bg-plain)"
      />
    </svg>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 46],
});

// Handle map clicks.
function MapClickHandler({
  onLocationChange,
}: {
  onLocationChange: (location: IAddressLocation) => void;
}) {
  useMapEvents({
    click(event) {
      onLocationChange({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

// Update map position when location changes.
function MapUpdater({ location }: { location: IAddressLocation | null }) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.flyTo([location.latitude, location.longitude], 15);
    }
  }, [location, map]);

  return null;
}

export default function AddressMap({
  location,
  onLocationChange,
}: IAddressMapProps) {
  const markerPosition: [number, number] | null = location
    ? [location.latitude, location.longitude]
    : null;
  // direction
  const locale = useLocale();

  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={13}
      zoomControl={false}
      scrollWheelZoom
      className="h-full w-full"
    >
      <ZoomControl position={locale === "ar" ? "topright" : "topleft"} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapClickHandler onLocationChange={onLocationChange} />

      <MapUpdater location={location} />

      {markerPosition && (
        <Marker
          position={markerPosition}
          icon={locationIcon}
          draggable
          eventHandlers={{
            dragend(event) {
              const marker = event.target;
              const position = marker.getLatLng();

              onLocationChange({
                latitude: position.lat,
                longitude: position.lng,
              });
            },
          }}
        />
      )}
    </MapContainer>
  );
}
