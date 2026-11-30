import type { StaticImageData } from "next/image";

export type PaymentMethodCardProps = {
  title: string;
  description: string;
  image: StaticImageData;
  selected: boolean;
  onClick: () => void;
};
