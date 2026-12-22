import { Flower2, Gift, ShieldCheck, Truck } from "lucide-react";

export const ABOUT_VALUES = [
  { id: "flowers", icon: Flower2 },
  { id: "gifts", icon: Gift },
  { id: "delivery", icon: Truck },
  { id: "payment", icon: ShieldCheck },
] as const;

export const ABOUT_PROMISES = [
  "promiseFresh",
  "promisePackaging",
  "promiseOccasions",
  "promiseBilingual",
] as const;
